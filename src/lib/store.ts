"use client";
import { useSyncExternalStore } from "react";
import { getProduct } from "@/data/products";
import { MAX_LINE_QTY, computeTotals } from "@/lib/pricing";

export type CartLine = { key: string; productId: string; size: string; color: string; qty: number };

export type Address = {
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
};
export type SavedAddress = Address & { id: string; label: string };
export type User = { name: string; email: string; phone: string };
export type OrderItem = { productId: string; name: string; image: string; size: string; color: string; qty: number; price: number };
export type Order = {
  reference: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  method: string;
  email: string;
  address: Address;
};

type State = {
  hydrated: boolean;
  cart: CartLine[];
  wishlist: string[];
  orders: Order[];
  user: User | null;
  addresses: SavedAddress[];
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickView: string | null;
  toast: { id: number; message: string } | null;
};

const KEY = "ashflow:v1";
let state: State = {
  hydrated: false,
  cart: [],
  wishlist: [],
  orders: [],
  user: null,
  addresses: [],
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickView: null,
  toast: null,
};
const serverState = state;
const listeners = new Set<() => void>();

function persist() {
  if (typeof window === "undefined" || !state.hydrated) return;
  try {
    const { cart, wishlist, orders, user, addresses } = state;
    localStorage.setItem(KEY, JSON.stringify({ cart, wishlist, orders, user, addresses }));
  } catch {
    /* storage unavailable (private mode / quota) — keep working in memory */
  }
}

function set(patch: Partial<State>, save = false) {
  state = { ...state, ...patch };
  if (save) persist();
  listeners.forEach((l) => l());
}

export function hydrate() {
  if (state.hydrated || typeof window === "undefined") return;
  let saved: Partial<State> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    saved = {};
  }
  const cart = (Array.isArray(saved.cart) ? saved.cart : []).filter((l) => l && getProduct(l.productId));
  state = {
    ...state,
    hydrated: true,
    cart,
    wishlist: (Array.isArray(saved.wishlist) ? saved.wishlist : []).filter((id) => getProduct(id)),
    orders: Array.isArray(saved.orders) ? saved.orders : [],
    user: saved.user ?? null,
    addresses: Array.isArray(saved.addresses) ? saved.addresses : [],
  };
  listeners.forEach((l) => l());
}

export function syncFromStorage() {
  state = { ...state, hydrated: false };
  hydrate();
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => selector(state),
    () => selector(serverState),
  );
}

export const lineKey = (productId: string, size: string, color: string) => `${productId}|${size}|${color}`;
export const maxQtyFor = (productId: string) => Math.min(getProduct(productId)?.stock ?? 0, MAX_LINE_QTY);

let toastId = 0;
export function showToast(message: string) {
  const id = ++toastId;
  set({ toast: { id, message } });
  setTimeout(() => {
    if (state.toast?.id === id) set({ toast: null });
  }, 3200);
}

export const actions = {
  addToCart(productId: string, size: string, color: string, qty = 1, openDrawer = true): { ok: boolean; message: string } {
    const p = getProduct(productId);
    if (!p) return { ok: false, message: "Product not found." };
    if (p.stock <= 0) return { ok: false, message: "This piece is currently sold out." };
    if (!p.sizes.includes(size) || p.soldOutSizes?.includes(size)) return { ok: false, message: "Please choose an available size." };
    const key = lineKey(productId, size, color);
    const max = maxQtyFor(productId);
    const existing = state.cart.find((l) => l.key === key);
    const current = existing?.qty ?? 0;
    if (current >= max) {
      showToast(`Maximum quantity of ${max} reached for ${p.name}.`);
      return { ok: false, message: `You already have the maximum available (${max}).` };
    }
    const next = Math.min(max, current + qty);
    const cart = existing
      ? state.cart.map((l) => (l.key === key ? { ...l, qty: next } : l))
      : [...state.cart, { key, productId, size, color, qty: next }];
    set({ cart, cartOpen: openDrawer ? true : state.cartOpen }, true);
    return { ok: true, message: next < current + qty ? `Limited stock — ${next} in your bag.` : "Added to your bag." };
  },
  setQty(key: string, qty: number) {
    const line = state.cart.find((l) => l.key === key);
    if (!line) return;
    if (qty <= 0) return actions.removeLine(key);
    const max = maxQtyFor(line.productId);
    if (qty > max) showToast(`Only ${max} available.`);
    set({ cart: state.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, max) } : l)) }, true);
  },
  changeSize(key: string, size: string) {
    const line = state.cart.find((l) => l.key === key);
    if (!line || line.size === size) return;
    const newKey = lineKey(line.productId, size, line.color);
    const dupe = state.cart.find((l) => l.key === newKey);
    const max = maxQtyFor(line.productId);
    let cart: CartLine[];
    if (dupe) {
      cart = state.cart
        .filter((l) => l.key !== key)
        .map((l) => (l.key === newKey ? { ...l, qty: Math.min(max, l.qty + line.qty) } : l));
    } else {
      cart = state.cart.map((l) => (l.key === key ? { ...l, size, key: newKey } : l));
    }
    set({ cart }, true);
  },
  removeLine(key: string) {
    set({ cart: state.cart.filter((l) => l.key !== key) }, true);
  },
  clearCart() {
    set({ cart: [] }, true);
  },
  toggleWishlist(id: string) {
    const has = state.wishlist.includes(id);
    set({ wishlist: has ? state.wishlist.filter((x) => x !== id) : [...state.wishlist, id] }, true);
    const p = getProduct(id);
    showToast(has ? "Removed from wishlist." : `${p?.name ?? "Item"} saved to wishlist.`);
  },
  removeFromWishlist(id: string) {
    set({ wishlist: state.wishlist.filter((x) => x !== id) }, true);
  },
  openCart: () => set({ cartOpen: true, searchOpen: false, menuOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, cartOpen: false, menuOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openMenu: () => set({ menuOpen: true }),
  closeMenu: () => set({ menuOpen: false }),
  openQuickView: (id: string) => set({ quickView: id }),
  closeQuickView: () => set({ quickView: null }),
  placeOrder(order: Order) {
    set({ orders: [order, ...state.orders], cart: [] }, true);
  },
  signIn: (user: User) => set({ user }, true),
  signOut: () => set({ user: null }, true),
  saveAddress(a: SavedAddress) {
    set({ addresses: [...state.addresses.filter((x) => x.id !== a.id), a] }, true);
  },
  removeAddress(id: string) {
    set({ addresses: state.addresses.filter((a) => a.id !== id) }, true);
  },
};

/** Selector helpers (primitives only → stable snapshots). */
export const selCount = (s: State) => s.cart.reduce((n, l) => n + l.qty, 0);
export const selSubtotal = (s: State) =>
  s.cart.reduce((n, l) => n + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
export const useCartTotals = () => computeTotals(useStore(selSubtotal));

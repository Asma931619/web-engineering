// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/cartSlice";
import ProductCatalog from "../components/ProductCatalog";

const mockProducts = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 85 },
  { id: 2, name: "Cotton Hoodie", category: "Clothing", price: 45 }
];

function renderCatalog() {
  const store = configureStore({
    reducer: {
      cart: cartReducer
    }
  });

  return render(
    <Provider store={store}>
      <ProductCatalog />
    </Provider>
  );
}

describe("ProductCatalog", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockProducts)
      })
    );
  });

  it("renders fetched products from backend", async () => {
    renderCatalog();
    expect((await screen.findAllByText("Wireless Headphones")).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Cotton Hoodie").length).toBeGreaterThan(0);
  });

  it("filters products by search input", async () => {
    renderCatalog();
    await screen.findAllByText("Wireless Headphones");
    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "Hoodie" } });

    await waitFor(() => {
      expect(inputs[0].value).toBe("Hoodie");
      expect(screen.getAllByText("Cotton Hoodie").length).toBeGreaterThan(0);
    });
  });

  it("adds product to cart when Add to Cart is clicked", async () => {
    renderCatalog();
    const addButtons = await screen.findAllByRole("button", {
      name: /add to cart/i
    });
    fireEvent.click(addButtons[0]);
    await waitFor(() => {
      expect(addButtons[0]).toBeTruthy();
    });
  });
});
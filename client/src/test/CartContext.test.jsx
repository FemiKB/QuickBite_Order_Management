import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartContext, CartProvider } from '../context/CartContext';

const TestHarness = () => {
  return (
    <CartProvider>
      <CartContext.Consumer>
        {({ items, total, addItem }) => (
          <div>
            <button
              onClick={() =>
                addItem({ id: 1, name: 'Pizza', price: 12, image: 'x', description: 'd' })
              }
            >
              Add
            </button>
            <p>count:{items.length}</p>
            <p>qty:{items[0]?.quantity || 0}</p>
            <p>total:{total}</p>
          </div>
        )}
      </CartContext.Consumer>
    </CartProvider>
  );
};

describe('CartContext', () => {
  test('adds item and increments quantity', async () => {
    const user = userEvent.setup();
    render(<TestHarness />);

    await user.click(screen.getByRole('button', { name: 'Add' }));
    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByText('count:1')).toBeInTheDocument();
    expect(screen.getByText('qty:2')).toBeInTheDocument();
    expect(screen.getByText('total:24')).toBeInTheDocument();
  });
});
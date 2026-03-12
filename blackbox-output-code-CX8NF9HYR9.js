// frontend/app/cart/page.tsx (Continuation)
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
          <div className="flex justify-between mb-2 text-gray-600">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>
          <div className="flex justify-between mb-4 text-gray-600">
            <span>Delivery Fee</span>
            <span>₹0</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-4">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <Link 
            href="/checkout" 
            className="block w-full bg-green-600 text-white text-center py-3 rounded-lg mt-6 font-bold hover:bg-green-700"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
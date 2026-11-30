import React, { useState } from 'react';
import { X, PackageSearch, Truck, CheckCircle2, Clock } from 'lucide-react';
import { api } from '../lib/api';

interface OrderTrackerModalProps {
  open: boolean;
  onClose: () => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<
    | {
        order_number: string;
        status: string;
        total: number;
        city: string;
        created_at: string;
        items_json: string;
        coupon_code: string;
      }[]
    | null
  >(null);

  if (!open) return null;

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.trackOrder(query);
      setResults(res.orders);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to track order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#FAF7F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5DDD0] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <PackageSearch className="h-4 w-4 text-[#8E4A34]" />
            <h2 className="font-serif-editorial text-2xl font-semibold text-[#1F1815]">Track Your Order</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#5C4E45] hover:bg-[#EFE7DA]"
            aria-label="Close order tracker"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#6B5D54]">
            Enter your Order Number (e.g. <strong>GG-123456</strong>) or the Email used at checkout.
          </p>

          <form onSubmit={handleTrack} className="mt-3 flex gap-2">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="GG-123456 or you@email.com"
              className="min-w-0 flex-1 rounded-xl border border-[#DDD3C4] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8E4A34]"
            />
            <button
              type="submit"
              disabled={loading}
              className="shrink-0 rounded-xl bg-[#1F1815] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#8E4A34]"
            >
              {loading ? '...' : 'Track'}
            </button>
          </form>

          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

          {results && (
            <div className="mt-5 max-h-72 space-y-3 overflow-y-auto">
              {results.length === 0 ? (
                <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 text-center text-xs text-[#6B5D54]">
                  No orders found matching <strong>{query}</strong>.
                </div>
              ) : (
                results.map((o) => (
                  <div key={o.order_number} className="rounded-2xl border border-[#E5DDD0] bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1F1815]">#{o.order_number}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#8E4A34]/15 px-3 py-1 text-[11px] font-bold text-[#8E4A34]">
                        {o.status === 'Delivered' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : o.status === 'Shipped' ? (
                          <Truck className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#6B5D54]">
                      Destination: {o.city} • Total: <strong>Rs. {o.total.toLocaleString()}</strong>
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { Scenario } from "@/lib/types";

export default function BreakdownTable({
  retailFlights,
  retailHotel,
  optimized,
}: {
  retailFlights: number;
  retailHotel: number;
  optimized: Scenario;
}) {
  const retailTotal = retailFlights + retailHotel;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-6 py-3 text-sm font-semibold text-slate-600">
              Category
            </th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-600 text-right">
              Retail Price
            </th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-600 text-right">
              Your Cost
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-100">
            <td className="px-6 py-4 font-medium text-slate-900">Flights</td>
            <td className="px-6 py-4 text-right text-slate-500">
              ${retailFlights.toLocaleString()}
            </td>
            <td className="px-6 py-4 text-right font-semibold text-slate-900">
              {optimized.flightCost === 0 ? (
                <span className="text-green-600">$0 (points)</span>
              ) : (
                `$${optimized.flightCost.toLocaleString()}`
              )}
            </td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="px-6 py-4 font-medium text-slate-900">Hotel</td>
            <td className="px-6 py-4 text-right text-slate-500">
              ${retailHotel.toLocaleString()}
            </td>
            <td className="px-6 py-4 text-right font-semibold text-slate-900">
              {optimized.hotelCost === 0 ? (
                <span className="text-green-600">$0 (points)</span>
              ) : optimized.hotelCost < retailHotel ? (
                <span className="text-green-600">
                  ${optimized.hotelCost.toLocaleString()}
                </span>
              ) : (
                `$${optimized.hotelCost.toLocaleString()}`
              )}
            </td>
          </tr>
          <tr className="bg-slate-50">
            <td className="px-6 py-4 font-bold text-slate-900">Total</td>
            <td className="px-6 py-4 text-right font-bold text-slate-500">
              ${retailTotal.toLocaleString()}
            </td>
            <td className="px-6 py-4 text-right font-bold text-green-600 text-lg">
              ${optimized.totalCost.toLocaleString()}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

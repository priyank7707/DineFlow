import { Users, Search, UserRound } from "lucide-react";

function Customers() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Customers Management
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Manage restaurant customers and their information.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#1B2528] p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Total Customers</p>
            <h3 className="mt-2 text-3xl font-bold text-white">--</h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B8787]/20">
            <Users size={24} className="text-[#29C7BD]" />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B2528]">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-white">
            Customer List
          </h3>

          <div className="relative w-full sm:w-64">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search customers..."
              className="w-full rounded-xl border border-white/10 bg-[#101719] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#29C7BD]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#101719] text-gray-400">
              <tr>
                <th className="px-5 py-4 font-medium">Customer Name</th>
                <th className="px-5 py-4 font-medium">Email</th>
                <th className="px-5 py-4 font-medium">Phone</th>
                <th className="px-5 py-4 font-medium">Total Bookings</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan={4} className="px-5 py-12">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B8787]/20">
                      <UserRound size={28} className="text-[#29C7BD]" />
                    </div>

                    <h4 className="font-semibold text-white">
                      No Customers Found
                    </h4>

                    <p className="mt-2 text-sm text-gray-400">
                      Customer information will appear here once available.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;
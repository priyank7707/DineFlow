import { Settings as SettingsIcon, UserRound, Store } from "lucide-react";

function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Settings
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Manage your admin profile and restaurant details.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#1B2528] p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#0B8787]/20 p-3">
            <UserRound size={22} className="text-[#29C7BD]" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Admin Profile</h3>
            <p className="text-sm text-gray-400">
              Manage your admin account details.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#1B2528] p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#0B8787]/20 p-3">
            <Store size={22} className="text-[#29C7BD]" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Restaurant Details</h3>
            <p className="text-sm text-gray-400">
              Manage restaurant information and opening hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
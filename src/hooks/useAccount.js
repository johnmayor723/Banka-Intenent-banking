/*import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

export function useAccount() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAccount = async () => {
    try {
      const me = await base44.auth.me();
      const accounts = await base44.entities.Account.filter({ created_by_id: me.id });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
      } else {
        // Create new account for the user using registration data
        const newAcct = await base44.entities.Account.create({
          account_name: me.full_name || me.email,
          account_number: me.account_number || ("20" + String(Date.now()).slice(-8)),
          balance: 50000,
          email: me.email,
          phone: me.phone || "",
          bvn_status: "not_enrolled",
          nin_status: "not_enrolled"
        });
        setAccount(newAcct);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccount();
  }, []);

  return { account, loading, refetch: fetchAccount };
}*/

import { useState } from "react";

export default function useAccount() {
  const [account] = useState({
    id: 1,
    account_number: "0123456789",
    account_name: "Mayowa Olusori",
    balance: 2500000
  });

  return {
    account,
    loading: false,
    error: null,
    refreshAccount: () => {}
  };
}
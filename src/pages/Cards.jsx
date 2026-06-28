import React, { useState, useEffect } from "react";
import useAccount from "../hooks/useAccount";

import BankCard from "../components/cards/BankCard";
import RequestCardModal from "../components/cards/RequestCardModal";

import {
  Plus,
  CreditCard,
  Snowflake,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";

export default function Cards() {
  const { account, loading: acctLoading } = useAccount();

  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequest, setShowRequest] = useState(false);
  const [freezeLoading, setFreezeLoading] = useState(null);

  const fetchCards = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    setCards([
      {
        id: 1,
        card_holder_name: "Demo Customer",
        card_number: "5399834567891234",
        card_type: "Debit",
        card_network: "Mastercard",
        expiry_month: "08",
        expiry_year: "29",
        cvv: "123",
        status: "active",
        is_primary: true,
      },
      {
        id: 2,
        card_holder_name: "Demo Customer",
        card_number: "5060991234567890",
        card_type: "Debit",
        card_network: "Verve",
        expiry_month: "05",
        expiry_year: "28",
        cvv: "456",
        status: "frozen",
        is_primary: false,
      },
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleRequestCard = async (form) => {
    try {
      const cardNumber =
        "5" +
        String(
          Math.floor(Math.random() * 1000000000000000)
        ).padStart(15, "0");

      const cvv = String(
        Math.floor(Math.random() * 900) + 100
      );

      const now = new Date();

      const expMonth = String(
        Math.floor(Math.random() * 12) + 1
      ).padStart(2, "0");

      const expYear = String(
        (now.getFullYear() + 4) % 100
      ).padStart(2, "0");

      const newCard = {
        id: Date.now(),
        card_holder_name: account?.account_name || "Demo Customer",
        card_number: cardNumber,
        card_type: form.card_type,
        card_network: form.card_network,
        expiry_month: expMonth,
        expiry_year: expYear,
        cvv,
        status: "active",
        is_primary: cards.length === 0,
      };

      setCards((prev) => [newCard, ...prev]);
      setShowRequest(false);

      alert("Card requested successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to request card");
    }
  };

  const handleFreeze = async (card) => {
    setFreezeLoading(card.id);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newStatus =
        card.status === "frozen"
          ? "active"
          : "frozen";

      setCards((prev) =>
        prev.map((c) =>
          c.id === card.id
            ? { ...c, status: newStatus }
            : c
        )
      );

      alert(
        newStatus === "frozen"
          ? "Card Frozen"
          : "Card Unfrozen"
      );
    } catch (error) {
      console.error(error);
    } finally {
      setFreezeLoading(null);
    }
  };

  if (acctLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-[#E8872B]/30 border-t-[#E8872B] rounded-full animate-spin" />
      </div>
    );
  }

  const activeCount = cards.filter(
    (c) => c.status === "active"
  ).length;

  const frozenCount = cards.filter(
    (c) => c.status === "frozen"
  ).length;

  return (
    <div className="pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            My Cards
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your cards
          </p>
        </div>

        <button
          onClick={() => setShowRequest(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E8872B] text-white"
        >
          <Plus size={18} />
          Request Card
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <CreditCard size={16} />
            <span className="text-xs">
              Total Cards
            </span>
          </div>
          <p className="text-2xl font-bold">
            {cards.length}
          </p>
        </div>

        <div className="bg-white border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck
              size={16}
              className="text-green-600"
            />
            <span className="text-xs">
              Active
            </span>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {activeCount}
          </p>
        </div>

        <div className="bg-white border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Snowflake
              size={16}
              className="text-blue-600"
            />
            <span className="text-xs">
              Frozen
            </span>
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {frozenCount}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2
            size={28}
            className="animate-spin"
          />
        </div>
      ) : cards.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center">
          <CreditCard
            size={32}
            className="mx-auto mb-4"
          />

          <h3 className="font-semibold">
            No Cards Yet
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Request your first BANKA card.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.1,
              }}
            >
              <BankCard
                card={card}
                loading={
                  freezeLoading === card.id
                }
                onFreeze={() =>
                  handleFreeze(card)
                }
              />
            </motion.div>
          ))}
        </div>
      )}

      <RequestCardModal
        open={showRequest}
        onClose={() =>
          setShowRequest(false)
        }
        onSubmit={handleRequestCard}
        accountName={
          account?.account_name ||
          "Demo Customer"
        }
      />
    </div>
  );
}
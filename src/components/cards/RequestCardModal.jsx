import React, { useState } from "react";
import { X, CreditCard, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

export default function RequestCardModal({ open, onClose, onSubmit, accountName }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    card_type: "debit",
    card_network: "verve",
  });

  if (!open) return null;

  const handleSubmit = async () => {
    setSubmitting(true);
    await onSubmit(form);
    setSubmitting(false);
    setForm({ card_type: "debit", card_network: "verve" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm p-0 md:p-4" onClick={onClose}>
      <div 
        className="bg-card w-full max-w-md rounded-t-2xl md:rounded-2xl shadow-xl animate-in slide-in-from-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <div className="flex items-center gap-2">
            <CreditCard size={20} className="text-[#E8872B]" />
            <h2 className="font-bold text-lg">Request New Card</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground">
            Your new card will be linked to your AZSA MFB account and ready for use immediately.
          </div>

          <div className="space-y-2">
            <Label>Card Holder Name</Label>
            <Input value={accountName || ""} disabled className="bg-muted/50" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Card Type</Label>
              <Select value={form.card_type} onValueChange={(v) => setForm(p => ({ ...p, card_type: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="debit">Debit Card</SelectItem>
                  <SelectItem value="credit">Credit Card</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Card Network</Label>
              <Select value={form.card_network} onValueChange={(v) => setForm(p => ({ ...p, card_network: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="verve">Verve</SelectItem>
                  <SelectItem value="mastercard">Mastercard</SelectItem>
                  <SelectItem value="visa">Visa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
            <Button 
              onClick={handleSubmit} 
              disabled={submitting}
              className="flex-1 bg-[#E8872B] hover:bg-[#d07825] text-white"
            >
              {submitting ? (
                <><Loader2 size={16} className="animate-spin mr-2" /> Requesting...</>
              ) : (
                "Request Card"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
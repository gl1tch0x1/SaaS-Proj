import { Crown } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";

function PremiumCard() {
  return (
    <Card className="border-0 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Crown size={16} />
          Pro Plan
        </div>
        <h3 className="text-base font-bold">Unlock premium growth tools</h3>
        <p className="text-xs text-indigo-100">Automated reports, team roles, and advanced campaign controls.</p>
        <Button variant="secondary" size="sm" className="w-full" asChild>
          <Link to="/pricing">Upgrade Now</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export default PremiumCard;

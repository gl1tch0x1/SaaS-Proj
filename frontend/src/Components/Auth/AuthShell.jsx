/* eslint-disable react/prop-types */
import { Sparkles } from "lucide-react";

import { Card, CardContent } from "@/Components/ui/card";

function AuthShell({ title, subtitle, children, asideTitle = "Secure Commerce Access", asideText = "Manage your business operations confidently with SOLTECH's modern dashboard and workflow suite." }) {
  return (
    <div className="grid min-h-[calc(100vh-9rem)] gap-6 lg:grid-cols-2">
      <Card className="order-2 border-0 shadow-xl lg:order-1">
        <CardContent className="space-y-5 p-6 md:p-8">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles size={16} />
            </div>
            SOLTECH
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </CardContent>
      </Card>

      <Card className="order-1 border-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-900 text-white shadow-2xl lg:order-2">
        <CardContent className="flex h-full flex-col justify-end gap-3 p-8">
          <p className="text-sm text-indigo-200">Trusted by scaling businesses</p>
          <h2 className="text-3xl font-bold leading-tight">{asideTitle}</h2>
          <p className="text-sm text-indigo-100">{asideText}</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default AuthShell;

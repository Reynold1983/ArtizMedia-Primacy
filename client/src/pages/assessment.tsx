import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Assessment() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation("/dignified-aging#assessment");
  }, [setLocation]);

  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <p className="text-muted-foreground">Redirecting to 65+ Dignified Aging Assessment...</p>
    </div>
  );
}

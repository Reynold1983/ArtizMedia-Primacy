import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Packages() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation("/dignified-aging");
  }, [setLocation]);

  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <p className="text-muted-foreground">Redirecting to Dignified Aging Plans...</p>
    </div>
  );
}

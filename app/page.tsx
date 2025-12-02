"use client";

import { useState } from "react";
import { fetchHello } from "@/app/api/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleFetchHello = async () => {
    setLoading(true);
    try {
      const data = await fetchHello();
      setMessage(data.message);
    } catch (error) {
      console.error("Error fetching hello:", error);
      setMessage("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Home page</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Test API Route</CardTitle>
          <CardDescription>Click the button below to test the /api/hello endpoint</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleFetchHello}
            disabled={loading}
            size="lg"
          >
            {loading ? "Loading..." : "Fetch Hello"}
          </Button>
          
          {message && (
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="pt-6">
                <p className="text-purple-900 font-semibold">{message}</p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
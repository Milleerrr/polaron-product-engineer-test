"use client";

import { useEffect, useState } from "react";
import { fetchAnalyses } from './utils/fetchAnalyses';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export type AnalysesData = { id: string, name: string, description?: string, type: string, value?: number, values?: Array<number> }

function formatResults(item: AnalysesData): string {
  if (item.type === "volume_fraction") {
    return `${((item.value || 0) * 100).toFixed(2)}%`;
  }
  
  const values = item.values || [];
  if (!values.length) return "No data";
  
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);
  
  return `Mean: ${mean.toFixed(2)}, Std Dev: ${stdDev.toFixed(2)}`;
}

export default function HomePage() {
  const [data, setData] = useState<AnalysesData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("")
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDataItem, setSelectedDataItem] = useState<AnalysesData>();

  useEffect(() => {
    fetchAnalysesData();
  }, [])

  const fetchAnalysesData = async () => {
    try {
      const data = await fetchAnalyses()

      if (!data) {
        setError('Error fetching data!')
      }

      setData(data)
    }
    catch (err: any) {
      console.log('Error no good!', err)
    }
    finally {
      setLoading(false)
    }
  }

  const filteredData = data.filter(item => item.name.toUpperCase().includes(searchQuery.toUpperCase()))

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Home page</h1>


      <div className="grid w-full max-w-sm items-center gap-3 mb-4">
        <span>Search</span>
        <Input type="string" placeholder="Search name" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
      </div>

      {selectedDataItem ?
        <Card className="bg-purple-50 border-purple-200">
          <CardContent>
            <p className="text-purple-900 font-semibold">Name: {selectedDataItem.name}</p>
            <p className="text-purple-900">Description: {selectedDataItem.description || "No description"}</p>
            <p className="text-purple-900">Type: {selectedDataItem.type === "volume_fraction" ? "Volume Fraction" : "Particle Size"}</p>
            <p className="text-purple-900">Results: {formatResults(selectedDataItem)}</p>
            <Button onClick={() => setSelectedDataItem(undefined)} className="mt-4 px-4 py-2">Back</Button>
          </CardContent>
        </Card>
        : (
          <Card>
            <CardHeader>
              <CardTitle>Analyses</CardTitle>
              <CardDescription>Search for an analysis by name</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">

              {loading && (
                <Card className="bg-purple-50 border-purple-200">
                  <CardContent>
                    <p className="text-purple-900 font-semibold">Loading...</p>
                  </CardContent>
                </Card>
              )}

              {error && (
                <Card className="bg-purple-50 border-purple-200">
                  <CardContent>
                    <p className="text-purple-900 font-semibold">{error}</p>
                  </CardContent>
                </Card>
              )}

              {filteredData.length ? filteredData.map((item) => (
                <Card key={item.id} className="border-purple-200 cursor-pointer hover:bg-purple-100" onClick={() => setSelectedDataItem(item)}>
                  <CardContent>
                    <p className="text-purple-900 font-semibold">{item.name}</p>
                    <p className="text-purple-900">{item.description || "No description"}</p>
                    <p className="text-purple-900">Type: {item.type === "volume_fraction" ? "Volume Fraction" : "Particle Size"}</p>
                    <p className="text-purple-900">Results: {formatResults(item)}</p>
                  </CardContent>
                </Card>
              )) :
                <Card className="bg-purple-50 border-purple-200">
                  <CardContent>
                    <span>No analyses found...</span>
                  </CardContent>
                </Card>
              }
            </CardContent>
          </Card>)}
    </div>
  );
}
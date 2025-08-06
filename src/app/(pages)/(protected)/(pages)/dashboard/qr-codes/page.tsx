"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Copy, Download, BarChart2, Plus } from "lucide-react";
import Image from "next/image";

interface QRCode {
  id: string;
  title: string;
  shortUrl: string;
  originalUrl: string;
  scans: number;
  createdAt: string;
}

export default function QRDashboard() {
  const [qrCodes, setQrCodes] = useState<QRCode[]>([
    {
      id: "1",
      title: "My Portfolio",
      shortUrl: "https://short.ly/abc123",
      originalUrl: "https://myportfolio.com",
      scans: 54,
      createdAt: "2025-08-01",
    },
    {
      id: "2",
      title: "Product Page",
      shortUrl: "https://short.ly/xyz456",
      originalUrl: "https://store.com/product/1",
      scans: 12,
      createdAt: "2025-08-02",
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<QRCode | null>(null);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">QR Code Dashboard</h1>
        <Button
          onClick={() => setShowCreateModal(true)}
          className="bg-white text-black hover:bg-gray-200"
        >
          <Plus className="mr-2 h-4 w-4" /> Create QR Code
        </Button>
      </div>

      {/* Search/Filters */}
      <div className="flex gap-4 mb-6">
        <Input placeholder="Search QR codes..." className="bg-white text-black" />
        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
          Filter by Date
        </Button>
        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
          Tags
        </Button>
      </div>

      {/* QR Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {qrCodes.map((qr) => (
          <Card key={qr.id} className="bg-neutral-900 border border-white">
            <CardHeader>
              <CardTitle className="text-lg">{qr.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <Image
                src={`/api/qr/${qr.id}`}
                alt="QR Code"
                width={120}
                height={120}
                className="mb-4 border border-white"
              />
              <p className="text-sm text-gray-300 truncate w-full text-center">{qr.shortUrl}</p>
              <p className="text-xs text-gray-500 mt-1">Scans: {qr.scans} | {qr.createdAt}</p>
              <div className="flex gap-3 mt-4">
                <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black"
                  onClick={() => setShowAnalytics(qr)}
                >
                  <BarChart2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create QR Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="bg-neutral-900 text-white border border-white">
          <DialogHeader>
            <DialogTitle>Create QR Code</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Input placeholder="Enter Original URL" className="bg-white text-black" />
            <Input placeholder="Title (Optional)" className="bg-white text-black" />
            <Button className="w-full bg-white text-black hover:bg-gray-200">Generate QR</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Analytics Drawer */}
      <Drawer open={!!showAnalytics} onOpenChange={() => setShowAnalytics(null)}>
        <DrawerContent className="bg-neutral-900 text-white border-t border-white">
          <DrawerHeader>
            <DrawerTitle>Analytics: {showAnalytics?.title}</DrawerTitle>
          </DrawerHeader>
          <div className="p-4">
            <p className="text-sm text-gray-400">Scans over time (chart placeholder)</p>
            <div className="mt-4 h-32 bg-neutral-800 flex items-center justify-center text-gray-500">
              📊 Chart Coming Soon
            </div>
            <p className="mt-4 text-sm">Total Scans: {showAnalytics?.scans}</p>
            <p className="text-sm text-gray-400">Created: {showAnalytics?.createdAt}</p>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

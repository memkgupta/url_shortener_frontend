'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Plus,
  Search,
  Filter,
  Calendar as CalendarIcon,
  MoreHorizontal,
  Edit,
  BarChart3,
  QrCode,
  Copy,
  ExternalLink,
  Trash2,
  Download,
  FileText,
  Tag,
  Link as LinkIcon,
  MousePointer,
  Activity,
  TrendingUp,
  X
} from 'lucide-react';
import { format, isWithinInterval, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { LinkDetails, ShortenedUrl } from '@/types/urls';
import { mockUrls } from '@/lib/data';

import { StatsModal } from '@/components/stats-modal';
import { QrCodeModal } from '@/components/qr-code-modal';
import { DateRange } from 'react-day-picker';
import Link from 'next/link';
import { useApiGet, useApiInfinite } from '@/hooks/api_hooks';
import { Page, PaginatedAPIResponse } from '@/types';
import {useDebounce} from "@uidotdev/usehooks"
export default function LinksPage() {
  const [urls, setUrls] = useState<LinkDetails[]>([]);
  const [urlFilter, setUrlFilter] = useState('');
  const [shortCodeFilter,setShortCodeFilter] = useState<String|null>(null);
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [clickFilter, setClickFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [statsModalUrl, setStatsModalUrl] = useState<ShortenedUrl | null>(null);
  const [qrModalUrl, setQrModalUrl] = useState<LinkDetails | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [page,setPage] = useState(1);
  const allTags = ["all"];
  const debouncedUrlFilter = useDebounce(urlFilter,500);
  const debouncedShortCodeFilter = useDebounce(shortCodeFilter,500);
  
  const buildParams = ()=>{
    const params:any = {}
    if(shortCodeFilter!=null)
    {
      params.shortCode = shortCodeFilter;
    }
    if(urlFilter!="")
    {
      params.original_url = urlFilter
    }
    if(dateRange !=null && dateRange?.from != null)
    {
      params.created_at_start = dateRange.from;
    }
    if(dateRange!=null && dateRange.to!=null)
      {
        params.created_at_end = dateRange.to;
      } 
    params.page = page;
    if(tagFilter!="all")
    {
      params.tags = [tagFilter]
    }
  }
  const {data:linksPage,isFetching} = useApiGet<Page<LinkDetails>>(`/url/details/all`,{params:buildParams()},{onError:(error)=>{

  },
 
  queryKey:["all-urls",tagFilter,debouncedShortCodeFilter,debouncedUrlFilter]})

  const handleSelectUrl = (urlId: string, checked: boolean) => {
    if (checked) {
      setSelectedUrls(prev => [...prev, urlId]);
    } else {
      setSelectedUrls(prev => prev.filter(id => id !== urlId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked && linksPage) {
      setSelectedUrls(linksPage.data.map(url => url.id));
    } else {
      setSelectedUrls([]);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleBulkDelete = () => {
    setUrls(prev => prev.filter(url => !selectedUrls.includes(url.id)));
    setSelectedUrls([]);
  };

  const handleBulkExport = () => {
    const selectedData = urls.filter(url => selectedUrls.includes(url.id));
    const csvContent = [
      ['Short URL', 'Original URL', 'Clicks', 'Created',  'Tags'].join(','),
      ...selectedData.map(url => [
        url.shortURL,
        url.originalURL,
        url.clicks,
        format(url.createdAt, 'MMM dd, yyyy'),
      
        url.tags?.join(';') || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'links-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAllFilters = () => {
    setUrlFilter('');
    setShortCodeFilter(null);
    setDateRange(undefined);
    setClickFilter('all');
    setTagFilter('all');
  };

  // Calculate analytics
  // = linksPage?.reduce((sum, url) => sum + url.clicks, 0);
  // const activeLinks = urls.filter(url => url.status === 'active').length;
  // const qrDownloads = urls.filter(url => url.hasQrCode).length;
  // const thisWeekClicks = Math.floor(totalClicks * 0.2); // Mock this week's data

  // Check if any filters are active
  const hasActiveFilters = shortCodeFilter || urlFilter.length>0 || dateRange?.from || clickFilter !== 'all' || tagFilter !== 'all';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-black">Links</h1>
              <p className="text-sm text-gray-600 mt-1">Manage and track your shortened URLs</p>
            </div>
            <Link className='bg-blue-600 rounded-md p-2 flex items-center text-center' href={"/dashboard/links/create"}>Create New</Link>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Overview Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Clicks</p>
                  <p className="text-2xl font-bold text-black">{totalClicks.toLocaleString()}</p>
                </div>
                <MousePointer className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Links</p>
                  <p className="text-2xl font-bold text-black">{activeLinks}</p>
                </div>
                <LinkIcon className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">QR Downloads</p>
                  <p className="text-2xl font-bold text-black">{qrDownloads}</p>
                </div>
                <QrCode className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">This Week</p>
                  <p className="text-2xl font-bold text-black">{thisWeekClicks.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div> */}

        {/* Filters and Search */}
        <Card className="border-gray-200 shadow-sm mb-6">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by URL, slug, or tags..."
                  value={urlFilter}
                  onChange={(e) => setUrlFilter(e.target.value)}
                  className="pl-10 border-gray-300 focus:border-black focus:ring-black"
                />
              </div>

              {/* Date Range Filter */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-48 justify-start text-left font-normal border-gray-300",
                      !dateRange?.from && "text-gray-500"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd")} -{" "}
                          {format(dateRange.to, "LLL dd")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd, y")
                      )
                    ) : (
                      "Date range"
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>

              {/* Click Count Filter */}
              <Select value={clickFilter} onValueChange={setClickFilter}>
                <SelectTrigger className="w-40 border-gray-300">
                  <SelectValue placeholder="Click count" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All clicks</SelectItem>
                  <SelectItem value="high">High (100+)</SelectItem>
                  <SelectItem value="medium">Medium (10-100)</SelectItem>
                  <SelectItem value="low">Low (&lt;10)</SelectItem>
                </SelectContent>
              </Select>

              {/* Tag Filter */}
              <Select value={tagFilter} onValueChange={setTagFilter}>
                <SelectTrigger className="w-40 border-gray-300">
                  <SelectValue placeholder="Filter by tag" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All tags</SelectItem>
                  {allTags.map(tag => (
                    <SelectItem key={tag} value={tag}>#{tag}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearAllFilters}
                  className="px-3"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>

        {/* Bulk Actions */}
        {selectedUrls.length > 0 && (
          <Card className="border-gray-200 shadow-sm mb-6 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-black">
                    {selectedUrls.length} link{selectedUrls.length !== 1 ? 's' : ''} selected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleBulkExport}
                    className="border-gray-300"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleBulkDelete}
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Links Table */}
        <Card className="border-gray-200 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
            {(isFetching || !linksPage) ? "Loading...":
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-200">
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedUrls.length === linksPage.total && linksPage.total > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="font-semibold text-black">Short Link</TableHead>
                    <TableHead className="font-semibold text-black">Original URL</TableHead>
                    <TableHead className="font-semibold text-black">Created</TableHead>
                    <TableHead className="font-semibold text-black">Clicks</TableHead>
                    <TableHead className="font-semibold text-black">Status</TableHead>
                    <TableHead className="font-semibold text-black">Tags</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {linksPage.total === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12">
                        <div className="flex flex-col items-center gap-2">
                          <LinkIcon className="h-8 w-8 text-gray-400" />
                          <p className="text-gray-600">No links found</p>
                          <p className="text-sm text-gray-500">
                            Try adjusting your search or filters
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    linksPage.data.map((url) => (
                      <TableRow key={url.id} className="border-gray-200 hover:bg-gray-50">
                        <TableCell>
                          <Checkbox
                            checked={selectedUrls.includes(url.id)}
                            onCheckedChange={(checked) => handleSelectUrl(url.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <a
                              href={url.shortURL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 font-mono text-sm"
                            >
                              {url.shortURL}
                            </a>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(url.shortURL, url.id)}
                              className="h-6 w-6 p-0 hover:bg-gray-200"
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                            {copiedId === url.id && (
                              <span className="text-xs text-green-600 font-medium">Copied!</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-800 max-w-xs truncate" title={url.originalURL}>
                              {url.originalURL}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => window.open(url.originalURL, '_blank')}
                              className="h-6 w-6 p-0 hover:bg-gray-200"
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-600">
                            {format(url.createdAt, 'MMM dd, yyyy')}
                          </span>
                        </TableCell>
                        <TableCell>
                          
                            {url.clicks.toLocaleString()}
                        
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={"default"}
                            className={'bg-green-100 text-green-800 hover:bg-green-100' 
                            
                            }
                          >
                            { '✅ Active' }
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {url.tags?.slice(0, 2).map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                            {url.tags && url.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{url.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem className="cursor-pointer">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                              
                                className="cursor-pointer"
                              >
                                
                               <Link className='flex items-center' href={`/dashboard/links/${url.id}`}>
                               <BarChart3 className="mr-2 h-4 w-4" /> View
                               </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => setQrModalUrl(url)}
                                className="cursor-pointer"
                              >
                                <QrCode className="mr-2 h-4 w-4" />
                                QR Code
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Stats Modal */}
    

      {/* QR Code Modal */}
      {/* {qrModalUrl && (
        <QrCodeModal
          url={qrModalUrl}
          open={!!qrModalUrl}
          onClose={() => setQrModalUrl(null)}
        />
      )} */}
    </div>
  );
}
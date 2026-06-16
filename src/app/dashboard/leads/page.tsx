"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Filter, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight,
  TrendingUp, TrendingDown, Users, UserPlus, DollarSign, Target,
  Mail, Phone, Building, Calendar, Clock, Tag, MessageSquare,
  Star, MoreHorizontal, ArrowLeft, X, ExternalLink, Download,
  CheckCircle2, XCircle, AlertCircle, Plus
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Avatar } from "@/src/components/ui/avatar";
import { leads, leadStatuses, leadSources, leadStats } from "@/src/data/leads";
import type { Lead } from "@/src/types";

const statusColors: Record<Lead["status"], "success" | "warning" | "secondary" | "destructive" | "premium" | "default"> = {
  "New": "success",
  "Contacted": "warning",
  "Qualified": "premium",
  "Proposal": "default",
  "Negotiation": "default",
  "Closed Won": "success",
  "Closed Lost": "destructive",
};

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Lead["status"] | "All">("All");
  const [sortField, setSortField] = useState<"date" | "score" | "name">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8;

  const filteredLeads = useMemo(() => {
    let result = [...leads];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter(l => l.status === statusFilter);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      else if (sortField === "score") cmp = a.score - b.score;
      else if (sortField === "name") cmp = a.name.localeCompare(b.name);
      return sortDir === "desc" ? -cmp : cmp;
    });

    return result;
  }, [searchQuery, statusFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filteredLeads.length / perPage);
  const paginatedLeads = filteredLeads.slice((currentPage - 1) * perPage, currentPage * perPage);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const metricsCards = [
    { title: "Total Leads", value: leadStats.totalLeads.toString(), icon: Users, change: "+24%", trend: "up" as const },
    { title: "New This Week", value: leadStats.newLeads.toString(), icon: UserPlus, change: "+8%", trend: "up" as const },
    { title: "Qualified", value: leadStats.qualifiedLeads.toString(), icon: Target, change: "+12%", trend: "up" as const },
    { title: "Avg. Score", value: leadStats.averageScore.toString(), icon: Star, change: "+5", trend: "up" as const },
    { title: "Pipeline Value", value: leadStats.totalValue, icon: DollarSign, change: "+18%", trend: "up" as const },
    { title: "Conversion", value: leadStats.conversionRate, icon: TrendingUp, change: "+3.2%", trend: "up" as const },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold">Lead Management</h1>
            <p className="text-muted-foreground">Track and manage your sales pipeline</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" /> Add Lead
            </Button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {metricsCards.map((metric) => (
            <Card key={metric.title}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <metric.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className={`flex items-center gap-0.5 text-xs font-medium ${
                    metric.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {metric.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {metric.change}
                  </div>
                </div>
                <p className="text-xl font-bold">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pipeline Funnel */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Pipeline Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {(leadStatuses as readonly string[]).slice(0, 6).map((status, i) => {
                const count = leads.filter(l => l.status === status).length;
                const maxCount = Math.max(...(leadStatuses as readonly string[]).slice(0, 6).map(s => leads.filter(l => l.status === s).length));
                const width = (count / maxCount) * 100;
                return (
                  <div key={status} className="text-center">
                    <div className="relative h-28 rounded-xl bg-muted overflow-hidden mb-2">
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/60 rounded-t-sm transition-all duration-500"
                        style={{ height: `${width}%` }}
                      />
                      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-white drop-shadow-md">
                        {count}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-tight">{status}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads by name, company, email, or service..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {["All", ...leadStatuses].map((status) => (
              <button
                key={status}
                onClick={() => { setStatusFilter(status as typeof statusFilter); setCurrentPage(1); }}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  statusFilter === status
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Sort controls */}
        <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span>Sort by:</span>
          {(["date", "score", "name"] as const).map((field) => (
            <button
              key={field}
              onClick={() => toggleSort(field)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                sortField === field ? "bg-primary/10 text-primary font-medium" : "hover:text-foreground"
              }`}
            >
              {field === "date" ? "Date" : field === "score" ? "Score" : "Name"}
              {sortField === field && (
                <ArrowUpDown className={`h-3 w-3 transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`} />
              )}
            </button>
          ))}
          <span className="ml-auto text-xs">
            {filteredLeads.length} lead{filteredLeads.length !== 1 && "s"}
          </span>
        </div>

        {/* Lead Cards */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {paginatedLeads.map((lead) => (
              <motion.div
                key={lead.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  onClick={() => setSelectedLead(selectedLead?.id === lead.id ? null : lead)}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    selectedLead?.id === lead.id
                      ? "border-primary/40 bg-primary/5 shadow-lg shadow-primary/5"
                      : "border-border/50 bg-card/50 hover:border-primary/30 hover:shadow-sm hover:bg-card/80"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Lead info */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <Avatar
                        alt={lead.name}
                        fallback={lead.name.split(" ").map(n => n[0]).join("")}
                        size="md"
                        className="shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold truncate">{lead.name}</h3>
                          <Badge variant={statusColors[lead.status]} className="shrink-0">{lead.status}</Badge>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                          <span className="flex items-center gap-1"><Building className="h-3 w-3" /> {lead.company}</span>
                          <span className="hidden sm:inline">·</span>
                          <span className="flex items-center gap-1 hidden sm:inline-flex"><Mail className="h-3 w-3" /> {lead.email}</span>
                          <span className="hidden sm:inline">·</span>
                          <span className="flex items-center gap-1 hidden md:inline-flex"><Tag className="h-3 w-3" /> {lead.service}</span>
                        </div>
                      </div>
                    </div>

                    {/* Score and date */}
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-center hidden sm:block">
                        <div className={`text-sm font-bold ${
                          lead.score >= 90 ? "text-emerald-500" : lead.score >= 70 ? "text-amber-500" : "text-muted-foreground"
                        }`}>
                          {lead.score}
                        </div>
                        <div className="text-[10px] text-muted-foreground">Score</div>
                      </div>
                      <div className="text-right hidden md:block">
                        <div className="text-sm font-medium">{lead.date}</div>
                        <div className="text-[10px] text-muted-foreground">{lead.source}</div>
                      </div>
                      <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                        selectedLead?.id === lead.id ? "rotate-180" : ""
                      }`} />
                    </div>
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {selectedLead?.id === lead.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.25, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-border">
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Left column */}
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Contact Information</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <a href={`mailto:${lead.email}`} className="hover:text-primary transition-colors">{lead.email}</a>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <a href={`tel:${lead.phone}`} className="hover:text-primary transition-colors">{lead.phone}</a>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Building className="h-4 w-4 text-muted-foreground" />
                                    <span>{lead.company} — {lead.position}</span>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Lead Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Tag className="h-4 w-4 text-muted-foreground" /> Service: {lead.service}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" /> Budget: {lead.budget}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Target className="h-4 w-4 text-muted-foreground" /> Source: {lead.source}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" /> Received: {lead.date}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground" /> Last Contact: {lead.lastContact}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Right column */}
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Lead Message</h4>
                                <p className="text-sm text-foreground bg-muted/50 rounded-xl p-4 leading-relaxed">
                                  &ldquo;{lead.message}&rdquo;
                                </p>
                              </div>

                              <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Activity Notes</h4>
                                <div className="space-y-2">
                                  {lead.notes.map((note, i) => (
                                    <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                      <div className="h-1.5 w-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                                      {note}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="flex flex-wrap gap-2 pt-2">
                                <Button size="sm" variant="default">
                                  <MessageSquare className="h-4 w-4 mr-1.5" /> Send Email
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Phone className="h-4 w-4 mr-1.5" /> Call
                                </Button>
                                <Button size="sm" variant="outline">
                                  <CheckCircle2 className="h-4 w-4 mr-1.5" /> Convert
                                </Button>
                                <Button size="sm" variant="outline" className="text-destructive hover:text-destructive">
                                  <XCircle className="h-4 w-4 mr-1.5" /> Lose
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty state */}
          {filteredLeads.length === 0 && (
            <div className="text-center py-20">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No leads found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * perPage + 1}–{Math.min(currentPage * perPage, filteredLeads.length)} of {filteredLeads.length}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 w-9 rounded-xl text-sm font-medium transition-all ${
                    currentPage === page
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {page}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

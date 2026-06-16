"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  TrendingUp, TrendingDown, Users, FolderOpen, 
  FileText, MessageSquare, Settings, LogOut,
  BarChart3, Activity, DollarSign, Clock, ArrowRight
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";
import { projects } from "@/src/data/projects";
import { services } from "@/src/data/services";
import { blogPosts } from "@/src/data/blog";
import { testimonials } from "@/src/data/misc";

type DashboardTab = "overview" | "projects" | "services" | "blog";

const metricsCards = [
  { title: "Total Projects", value: "500+", icon: FolderOpen, change: "+12%", trend: "up" },
  { title: "Active Projects", value: "48", icon: Activity, change: "+8%", trend: "up" },
  { title: "Total Leads", value: "2,847", icon: MessageSquare, change: "+24%", trend: "up" },
  { title: "Conversion Rate", value: "18.5%", icon: TrendingUp, change: "+3.2%", trend: "up" },
  { title: "Blog Posts", value: "156", icon: FileText, change: "+5%", trend: "up" },
  { title: "Monthly Revenue", value: "$2.4M", icon: DollarSign, change: "+15%", trend: "up" },
];

const recentLeads = [
  { name: "John Smith", company: "TechCorp", email: "john@techcorp.com", service: "Digital Transformation", date: "2025-06-15", status: "New" },
  { name: "Sarah Johnson", company: "InnovateLab", email: "sarah@innovatelab.com", service: "Cloud Solutions", date: "2025-06-14", status: "Contacted" },
  { name: "Michael Brown", company: "DataFlow Inc", email: "michael@dataflow.com", service: "Data & Analytics", date: "2025-06-13", status: "Qualified" },
  { name: "Emily Davis", company: "CloudNine", email: "emily@cloudnine.com", service: "Cybersecurity", date: "2025-06-12", status: "Proposal" },
  { name: "David Wilson", company: "SmartSys", email: "david@smartsys.com", service: "Software Development", date: "2025-06-11", status: "New" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");

  const sidebarLinks: { label: string; value: string; icon: any; href?: string }[] = [
    { label: "Overview", value: "overview", icon: BarChart3 },
    { label: "Projects", value: "projects", icon: FolderOpen },
    { label: "Services", value: "services", icon: Settings },
    { label: "Blog", value: "blog", icon: FileText },
    { label: "Leads", value: "leads", icon: MessageSquare, href: "/dashboard/leads" },
  ];
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="success" className="gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </Badge>
            <Button variant="outline" size="sm">
              <LogOut className="h-4 w-4 mr-2" /> Sign Out
            </Button>
          </div>
        </div>

        {/* Dashboard Layout */}
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-1 p-3 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
              {sidebarLinks.map((link) =>
                link.href ? (
                  <Link
                    key={link.value}
                    href={link.href}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-muted-foreground hover:text-foreground hover:bg-accent group"
                  >
                    <span className="flex items-center gap-3">
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </span>
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                ) : (
                  <button
                    key={link.value}
                    onClick={() => setActiveTab(link.value as DashboardTab)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === link.value
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-5 space-y-8">
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Metrics Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {metricsCards.map((metric) => (
                    <Card key={metric.title}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <metric.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className={`flex items-center gap-1 text-sm font-medium ${
                            metric.trend === "up" ? "text-emerald-500" : "text-red-500"
                          }`}>
                            {metric.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                            {metric.change}
                          </div>
                        </div>
                        <p className="text-2xl font-bold mb-1">{metric.value}</p>
                        <p className="text-sm text-muted-foreground">{metric.title}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Recent Leads */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Leads</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Name</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Company</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground hidden md:table-cell">Service</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground hidden md:table-cell">Date</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentLeads.map((lead) => (
                            <tr key={lead.email} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-2">
                                <div>
                                  <p className="font-medium">{lead.name}</p>
                                  <p className="text-xs text-muted-foreground">{lead.email}</p>
                                </div>
                              </td>
                              <td className="py-3 px-2 text-muted-foreground">{lead.company}</td>
                              <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{lead.service}</td>
                              <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{lead.date}</td>
                              <td className="py-3 px-2">
                                <Badge variant={lead.status === "New" ? "success" : lead.status === "Contacted" ? "warning" : "secondary"}>
                                  {lead.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "projects" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Projects Management</CardTitle>
                    <Badge variant="premium">{projects.length} Total</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Project</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Client</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Industry</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Category</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((project) => (
                            <tr key={project.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-2 font-medium">{project.title}</td>
                              <td className="py-3 px-2 text-muted-foreground">{project.client}</td>
                              <td className="py-3 px-2">
                                <Badge variant="secondary">{project.industry}</Badge>
                              </td>
                              <td className="py-3 px-2 text-muted-foreground">{project.category}</td>
                              <td className="py-3 px-2">
                                <Button variant="ghost" size="sm">Edit</Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "services" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Services Management</CardTitle>
                    <Badge variant="premium">{services.length} Total</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Service</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Features</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Benefits</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {services.map((service) => (
                            <tr key={service.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-2 font-medium">{service.title}</td>
                              <td className="py-3 px-2 text-muted-foreground">{service.features.length} features</td>
                              <td className="py-3 px-2 text-muted-foreground">{service.benefits.length} benefits</td>
                              <td className="py-3 px-2">
                                <Button variant="ghost" size="sm">Edit</Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "blog" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Blog Management</CardTitle>
                    <Badge variant="premium">{blogPosts.length} Posts</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Title</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Category</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Author</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Published</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {blogPosts.map((post) => (
                            <tr key={post.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-2 font-medium max-w-[200px] truncate">{post.title}</td>
                              <td className="py-3 px-2">
                                <Badge variant="secondary">{post.category}</Badge>
                              </td>
                              <td className="py-3 px-2 text-muted-foreground">{post.author.name}</td>
                              <td className="py-3 px-2 text-muted-foreground">
                                {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </td>
                              <td className="py-3 px-2">
                                <Button variant="ghost" size="sm">Edit</Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}


          </div>
        </div>
      </div>
    </div>
  );
}

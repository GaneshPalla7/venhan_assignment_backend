"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Search, RefreshCw, ArrowRight, CheckCircle, Network } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Interactive Applications Hub
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore powerful applications built with modern web technologies and OOP principles
          </p>
          <div className="flex gap-4 justify-center pt-4 flex-wrap">
            <Link href="/library">
              <Button size="lg" className="text-lg">
                Library System
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/diagram-flow">
              <Button size="lg" variant="outline" className="text-lg">
                Diagram Flow
                <Network className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Library Management System */}
          <Card className="border-2 hover:shadow-xl transition-all">
            <CardHeader>
              <BookOpen className="h-16 w-16 mb-4 text-blue-600" />
              <CardTitle className="text-2xl">Library Management System</CardTitle>
              <CardDescription className="text-base">
                A comprehensive solution for managing books, borrowers, and library operations with modern OOP principles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Book Management</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Borrower Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Borrow & Return</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Smart Search</span>
                </div>
              </div>
              <Link href="/library" className="block">
                <Button className="w-full mt-4">
                  Launch Application
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Diagram Flow System */}
          <Card className="border-2 hover:shadow-xl transition-all">
            <CardHeader>
              <Network className="h-16 w-16 mb-4 text-purple-600" />
              <CardTitle className="text-2xl">Interactive Diagram Flow</CardTitle>
              <CardDescription className="text-base">
                Create dynamic flow diagrams with React Flow - add nodes, connect edges, and visualize relationships interactively
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Add Nodes/Edges</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Drag & Connect</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Export/Import JSON</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Auto-Save</span>
                </div>
              </div>
              <Link href="/diagram-flow" className="block">
                <Button className="w-full mt-4" variant="outline">
                  Launch Application
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Library Features Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Library System Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <BookOpen className="h-12 w-12 mb-4 text-blue-600" />
              <CardTitle>Book Management</CardTitle>
              <CardDescription>
                Add, update, and remove books with detailed information including title, author, ISBN, genre, and quantity tracking
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 mb-4 text-purple-600" />
              <CardTitle>Borrower Management</CardTitle>
              <CardDescription>
                Manage library members with contact details, membership IDs, and track their borrowing history
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <RefreshCw className="h-12 w-12 mb-4 text-green-600" />
              <CardTitle>Borrow & Return</CardTitle>
              <CardDescription>
                Handle book borrowing and returns with automatic due date calculation (14 days) and overdue tracking
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <Search className="h-12 w-12 mb-4 text-orange-600" />
              <CardTitle>Smart Search</CardTitle>
              <CardDescription>
                Search books by title, author, or genre with real-time availability status and quantity display
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Technical Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Built with Modern Technologies</CardTitle>
              <CardDescription>Professional architecture with TypeScript and React</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">OOP Principles</p>
                    <p className="text-sm text-muted-foreground">Encapsulation, classes, and business logic</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">React Flow Integration</p>
                    <p className="text-sm text-muted-foreground">Interactive diagram visualization library</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">State Management</p>
                    <p className="text-sm text-muted-foreground">LocalStorage persistence and React hooks</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Type Safety</p>
                    <p className="text-sm text-muted-foreground">Full TypeScript support with strong typing</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore full-featured applications with intuitive interfaces and powerful functionality
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/library">
              <Button size="lg" className="text-lg">
                Library System
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/diagram-flow">
              <Button size="lg" variant="outline" className="text-lg">
                Diagram Flow
                <Network className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Interactive Applications Hub - Built with Next.js, TypeScript, React Flow, and Shadcn UI</p>
        </div>
      </footer>
    </div>
  )
}
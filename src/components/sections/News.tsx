import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Clock,
  Eye,
  MessageSquare,
  Search,
  ThumbsUp,
  Filter,
} from "lucide-react";

const News = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const newsCategories = [
    "Barchasi",
    "Turnirlar",
    "Yangilanishlar",
    "Esport",
    "Jamiyat",
  ];

  const newsArticles = [
    {
      id: 1,
      title: "SmartSport 2025 xalqaro turniri e’lon qilindi",
      excerpt:
        "Yilning eng katta turniri 1 million yevro mukofot jamg‘armasi bilan bo‘lib o‘tadi...",
      date: "2025-03-28",
      readTime: "4 daqiqa",
      category: "Turnirlar",
      image: "https://placehold.co/800x400/667eea/ffffff?text=Turnir+2025",
      views: 3452,
      likes: 782,
      comments: 134,
    },
    {
      id: 2,
      title: "Platformaning katta yangilanishi - 3.0 versiya",
      excerpt: "Yangi funksiyalar sizning turnir tajribangizni o‘zgartiradi...",
      date: "2025-03-15",
      readTime: "6 daqiqa",
      category: "Yangilanishlar",
      image: "https://placehold.co/800x400/4c51bf/ffffff?text=Versiya+3.0",
      views: 2841,
      likes: 621,
      comments: 98,
    },
    {
      id: 3,
      title: "Esport chempioni NeoFrag bilan eksklyuziv intervyu",
      excerpt:
        "Chempion o‘z mashg‘ulotlari, rutinasi va kelajak rejalari haqida so‘zlab berdi...",
      date: "2025-03-10",
      readTime: "8 daqiqa",
      category: "Esport",
      image: "https://placehold.co/800x400/8b5cf6/ffffff?text=Intervyu+NeoFrag",
      views: 5127,
      likes: 1243,
      comments: 221,
    },
    {
      id: 4,
      title: "Yangi reyting tizimi - Siz uchun nimalar o‘zgaradi",
      excerpt:
        "Yangi ELO tizimi reytinglarni yanada aniq va adolatli qiladi...",
      date: "2025-02-25",
      readTime: "5 daqiqa",
      category: "Yangilanishlar",
      image: "https://placehold.co/800x400/ec4899/ffffff?text=ELO+Tizimi",
      views: 1893,
      likes: 473,
      comments: 87,
    },
    {
      id: 5,
      title: "2025 qish kubogi natijalari",
      excerpt: "Musobaqadagi eng yorqin lahzalar va ajoyib natijalar...",
      date: "2025-02-12",
      readTime: "7 daqiqa",
      category: "Turnirlar",
      image: "https://placehold.co/800x400/10b981/ffffff?text=Qish+Kubogi+2025",
      views: 2673,
      likes: 582,
      comments: 103,
    },
    {
      id: 6,
      title: "SmartSport jamoa dasturi ishga tushirildi",
      excerpt: "Amateur o‘yinchilarni qo‘llab-quvvatlash uchun yangi dastur...",
      date: "2025-01-30",
      readTime: "3 daqiqa",
      category: "Jamiyat",
      image: "https://placehold.co/800x400/f97316/ffffff?text=Jamiyat+Dasturi",
      views: 1456,
      likes: 398,
      comments: 64,
    },
  ];

  const filteredArticles = searchTerm
    ? newsArticles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : newsArticles;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 container pt-30 mx-auto px-6 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl text-foreground font-bold tracking-tight mb-3">
              Sport yangiliklari
            </h1>
            <p className="text-muted-foreground">
              Platformadagi eng so‘nggi yangiliklar, yangilanishlar va sport
              voqealari
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Yangiliklarni qidirish..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="text-foreground border-border/50 px-3">
                <Filter className="mr-2 h-4 w-4" />
                Filtr
              </Button>
              <Tabs defaultValue="Barchasi" className="w-auto">
                <TabsList>
                  {newsCategories.map((category) => (
                    <TabsTrigger
                      key={category}
                      value={category}
                      className="text-xs md:text-sm"
                    >
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Card
                key={article.id}
                className="border border-border/50 bg-card/50 backdrop-blur-md overflow-hidden flex flex-col hover:shadow-xl transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                  />
                </div>

                <CardHeader>
                  <div className="flex justify-between items-center mb-2">
                    <Badge
                      variant="outline"
                      className="bg-primary/10 border-primary/20 text-primary"
                    >
                      {article.category}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(article.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </div>

                  <CardTitle className="line-clamp-2 hover:text-accent transition-colors">
                    <a href={`/news/${article.id}`}>{article.title}</a>
                  </CardTitle>

                  <CardDescription className="line-clamp-2">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-grow">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    <span>{article.readTime} o‘qish</span>
                  </div>
                </CardContent>

                <CardFooter className="flex justify-between border-t border-border/30 pt-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Eye className="h-3.5 w-3.5 mr-1" />
                      <span>{article.views}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <ThumbsUp className="h-3.5 w-3.5 mr-1" />
                      <span>{article.likes}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MessageSquare className="h-3.5 w-3.5 mr-1" />
                      <span>{article.comments}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-foreground hover:text-accent hover:bg-accent/10"
                  >
                    Batafsil
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium mb-2">
                Hech qanday yangilik topilmadi
              </h3>
              <p className="text-muted-foreground">
                Boshqa so‘z bilan qidirib ko‘ring
              </p>
            </div>
          )}

          {filteredArticles.length > 0 && (
            <div className="mt-12 flex justify-center">
              <Button
                variant="outline"
                className="border-accent/30 text-accent"
              >
                Ko‘proq yangiliklar
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default News;

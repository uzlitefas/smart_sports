import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Eye, Database, Globe, Shield, Bell } from "lucide-react";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 container mx-auto px-6 py-10">
        <div className="max-w-4xl pt-20 mx-auto">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <Lock className="h-6 w-6 text-foreground" />
              <h1 className="text-3xl font-bold text-foreground tracking-tight">
                Maxfiylik siyosati
              </h1>
            </div>
            <p className="text-muted-foreground">
              Oxirgi yangilanish: 2025-yil 4-aprel
            </p>
          </div>

          <div className="mb-8">
            <p className="text-muted-foreground">
              Sizning shaxsiy ma’lumotlaringiz xavfsizligi biz uchun muhim.
              Ushbu maxfiylik siyosati SmartSport platformasida ma’lumotlar
              qanday yig‘ilishi, ishlatilishi va himoya qilinishini
              tushuntiradi.
            </p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="collecte" className="mb-10">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="collecte" className="flex items-center">
                <Database className="h-4 w-4 mr-2" /> Yig‘ish
              </TabsTrigger>

              <TabsTrigger value="utilisation" className="flex items-center">
                <Eye className="h-4 w-4 mr-2" /> Foydalanish
              </TabsTrigger>

              <TabsTrigger value="protection" className="flex items-center">
                <Shield className="h-4 w-4 mr-2" /> Himoya
              </TabsTrigger>
            </TabsList>

            {/* COLLECTE */}
            <TabsContent value="collecte" className="mt-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Ma’lumotlarni yig‘ish
                  </h2>

                  <p className="text-muted-foreground mb-6">
                    Biz xizmatlarni yaxshilash uchun turli ma’lumotlarni
                    yig‘amiz.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        Siz taqdim etadigan ma’lumotlar
                      </h3>
                      <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                        <li>Hisob ma’lumotlari (ism, email, parol)</li>
                        <li>Profil ma’lumotlari (taxallus, avatar)</li>
                        <li>To‘lov ma’lumotlari</li>
                        <li>Xabarlar va izohlar</li>
                      </ul>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-lg font-medium mb-2">
                        Avtomatik yig‘iladigan ma’lumotlar
                      </h3>
                      <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                        <li>Foydalanish statistikasi</li>
                        <li>Qurilma ma’lumotlari</li>
                        <li>Joylashuv (IP orqali)</li>
                        <li>Cookie fayllar</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* UTILISATION */}
            <TabsContent value="utilisation" className="mt-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Ma’lumotlardan foydalanish
                  </h2>

                  <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                    <li>Hisobni yaratish va boshqarish</li>
                    <li>Xizmatni yaxshilash</li>
                    <li>Turnirlarda ishtirokni ta’minlash</li>
                    <li>Aloqa va bildirishnomalar</li>
                    <li>Xavfsizlikni ta’minlash</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            {/* PROTECTION */}
            <TabsContent value="protection" className="mt-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Ma’lumotlarni himoya qilish
                  </h2>

                  <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                    <li>Shifrlash tizimi</li>
                    <li>Cheklangan kirish huquqi</li>
                    <li>Xavfsizlik monitoringi</li>
                    <li>Muntazam tekshiruvlar</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Footer info */}
          <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
            <CardContent className="p-6 space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Ma’lumotlarni ulashish
                </h2>
                <p className="text-muted-foreground">
                  Biz ma’lumotlaringizni sotmaymiz. Faqat zarur hollarda va
                  qonuniy asosda ulashamiz.
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Sizning huquqlaringiz
                </h2>
                <ul className="text-muted-foreground list-disc list-inside ml-4">
                  <li>Ma’lumotlarni ko‘rish</li>
                  <li>Tahrirlash yoki o‘chirish</li>
                  <li>Rozilikni bekor qilish</li>
                  <li>Shikoyat qilish</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Privacy;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HelpCircle,
  FileQuestion,
  BookOpen,
  MessageSquare,
  PhoneCall,
  Mail,
} from "lucide-react";

const Support = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 container mx-auto px-6 py-10">
        <div className="max-w-5xl pt-20 mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl text-foreground font-bold tracking-tight mb-3">
             Support
            </h1>
            <p className="text-muted-foreground">
              Biz sizga sport platformasi bilan bog‘liq barcha savol va
              muammolarda yordam beramiz
            </p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="ressources" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="ressources">Resurslar</TabsTrigger>
              <TabsTrigger value="contact">
                To‘g‘ridan-to‘g‘ri aloqa
              </TabsTrigger>
              <TabsTrigger value="faq">Tez-tez savollar</TabsTrigger>
            </TabsList>

            {/* RESOURCES */}
            <TabsContent value="ressources" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border border-border/50 bg-card/50 backdrop-blur-md hover:shadow-xl transition-all">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <HelpCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Yordam markazi</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        To‘liq qo‘llanmalar
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      Sport platformadan foydalanish bo‘yicha to‘liq
                      qo‘llanmalar va yo‘riqnomalar.
                    </p>
                    <a
                      href="#"
                      className="text-accent hover:underline font-medium"
                    >
                      Yordam markaziga o‘tish →
                    </a>
                  </CardContent>
                </Card>

                <Card className="border border-border/50 bg-card/50 backdrop-blur-md hover:shadow-xl transition-all">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-accent/10 p-3 rounded-full">
                      <FileQuestion className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle>Tez savollar (FAQ)</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tez javoblar
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      Eng ko‘p beriladigan savollarga tez javob toping.
                    </p>
                    <a
                      href="/faq"
                      className="text-accent hover:underline font-medium"
                    >
                      FAQ bo‘limi →
                    </a>
                  </CardContent>
                </Card>

                <Card className="border border-border/50 bg-card/50 backdrop-blur-md hover:shadow-xl transition-all">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-green-500/10 p-3 rounded-full">
                      <BookOpen className="h-6 w-6 text-green-500" />
                    </div>
                    <div>
                      <CardTitle>Sport qo‘llanmalar</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Strategiya va maslahatlar
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      O‘yin mahoratini oshirish uchun sport bo‘yicha
                      qo‘llanmalar.
                    </p>
                    <a
                      href="#"
                      className="text-accent hover:underline font-medium"
                    >
                      Qo‘llanmalarni ko‘rish →
                    </a>
                  </CardContent>
                </Card>

                <Card className="border border-border/50 bg-card/50 backdrop-blur-md hover:shadow-xl transition-all">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-amber-500/10 p-3 rounded-full">
                      <MessageSquare className="h-6 w-6 text-amber-500" />
                    </div>
                    <div>
                      <CardTitle>Jamoa (Community)</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        O‘yinchilar bilan muloqot
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      Boshqa sportchilar bilan fikr almashing va yordam oling.
                    </p>
                    <a
                      href="#"
                      className="text-accent hover:underline font-medium"
                    >
                      Jamoaga qo‘shilish →
                    </a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* CONTACT */}
            <TabsContent value="contact" className="space-y-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-medium mb-4">
                        Biz bilan bog‘laning
                      </h3>

                      <p className="text-muted-foreground mb-6">
                        Sport platforma bo‘yicha har qanday savolingizga javob
                        beramiz.
                      </p>

                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Mail className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Email</p>
                            <a
                              href="mailto:support@smartsport.com"
                              className="text-accent hover:underline"
                            >
                              support@smartsport.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <PhoneCall className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Telefon</p>
                            <a
                              href="tel:+33123456789"
                              className="text-accent hover:underline"
                            >
                              +33 1 23 45 67 89
                            </a>
                            <p className="text-xs text-muted-foreground">
                              Dush-Juma, 9:00–18:00
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <MessageSquare className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Jonli chat</p>
                            <a href="#" className="text-accent hover:underline">
                              Chatni boshlash
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAQ */}
            <TabsContent value="faq">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md">
                <CardContent className="p-6">
                  <h3 className="text-xl font-medium mb-4">Tez-tez savollar</h3>

                  <div className="space-y-4">
                    <div className="border border-border/50 rounded-lg p-4">
                      <h4 className="font-medium mb-2">
                        Parolni qanday tiklash mumkin?
                      </h4>
                      <p className="text-muted-foreground">
                        “Parolni unutdingizmi” tugmasi orqali tiklashingiz
                        mumkin.
                      </p>
                    </div>

                    <div className="border border-border/50 rounded-lg p-4">
                      <h4 className="font-medium mb-2">
                        Profilni qanday o‘zgartirish mumkin?
                      </h4>
                      <p className="text-muted-foreground">
                        Sozlamalar bo‘limidan profilni tahrirlashingiz mumkin.
                      </p>
                    </div>

                    <div className="border border-border/50 rounded-lg p-4">
                      <h4 className="font-medium mb-2">
                        Muammo haqida qanday xabar beraman?
                      </h4>
                      <p className="text-muted-foreground">
                        Support orqali “texnik muammo” kategoriyasini tanlang.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Support;

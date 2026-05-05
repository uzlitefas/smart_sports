import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield } from "lucide-react";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      
      <main className="flex-1 pt-30 container mx-auto px-6 py-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="h-6 w-6 text-foreground text-accent" />
              <h1 className="text-3xl text-foreground font-bold tracking-tight">
                Foydalanish shartlari (Sport & Trainer tizimi)
              </h1>
            </div>
            <p className="text-muted-foreground">
              Oxirgi yangilanish: 2025-yil 4-aprel
            </p>
          </div>

          <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl mb-8">
            <CardContent className="p-6">
              <div className="space-y-6">

                <div>
                  <h2 className="text-xl font-semibold mb-4">1. Shartlarni qabul qilish</h2>
                  <p className="text-muted-foreground">
                    SmartSport platformasidan foydalanish uchun siz ushbu shartlarga rozilik bildirasiz.
                    Platformaga kirish yoki turnirlarda ishtirok etish faqat ro‘yxatdan o‘tgan foydalanuvchilar va
                    tasdiqlangan TRAINER (murabbiy) hisobiga ega foydalanuvchilar uchun ochiq.
                  </p>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">2. Trainer (murabbiy) tizimi</h2>
                  <p className="text-muted-foreground">
                    Turnirlarda qatnashish yoki jamoa boshqarish uchun foydalanuvchi TRAINER maqomiga ega bo‘lishi kerak.
                    Trainer quyidagilarni ta’minlaydi:
                  </p>
                  <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                    <li>O‘yinchilarni ro‘yxatdan o‘tkazish va boshqarish</li>
                    <li>Turnirlarga jamoani yuborish</li>
                    <li>O‘yinchilarning sport tayyorgarligini nazorat qilish</li>
                    <li>Sport etikasi va qoidalariga rioya qilish</li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">3. Turnirlarda ishtirok</h2>
                  <p className="text-muted-foreground mb-4">
                    Turnirlarda qatnashish faqat quyidagi shartlarda mumkin:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-500 mt-0.5" />
                      Trainer tomonidan tasdiqlangan jamoa bo‘lishi kerak
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-500 mt-0.5" />
                      O‘yinchilar platformada ro‘yxatdan o‘tgan bo‘lishi kerak
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-500 mt-0.5" />
                      Sport qoidalariga qat’iy rioya qilinishi shart
                    </li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">4. Hisob va xavfsizlik</h2>
                  <p className="text-muted-foreground">
                    Har bir foydalanuvchi va trainer o‘z hisobining xavfsizligi uchun javobgardir.
                    Login ma’lumotlarini uchinchi shaxslarga berish taqiqlanadi.
                  </p>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">5. Sport etikasi</h2>
                  <p className="text-muted-foreground">
                    SmartSport platformasida:
                  </p>
                  <ul className="space-y-2 text-muted-foreground list-disc list-inside ml-4">
                    <li>Adolatli o‘yin (fair play) majburiy</li>
                    <li>Cheat yoki noqonuniy dasturlar taqiqlanadi</li>
                    <li>Haqorat va toksik xatti-harakatlarga yo‘l qo‘yilmaydi</li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">6. Platforma huquqi</h2>
                  <p className="text-muted-foreground">
                    SmartSport istalgan vaqtda foydalanuvchini yoki trainerni platformadan cheklash huquqiga ega.
                    Qoidabuzarlik aniqlansa, hisob bloklanishi mumkin.
                  </p>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">7. Turnir mukofotlari</h2>
                  <p className="text-muted-foreground">
                    Mukofotlar faqat rasmiy turnir natijalari asosida beriladi.
                    Trainer noto‘g‘ri ma’lumot bersa, jamoa diskvalifikatsiya qilinadi.
                  </p>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">8. Kontakt</h2>
                  <p className="text-muted-foreground">
                    Savollar uchun:{" "}
                    <a href="mailto:legal@smartsport.com" className="text-accent hover:underline">
                      legal@smartsport.com
                    </a>
                  </p>
                </div>

              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-muted-foreground">
              Ushbu shartlar SmartSport sport platformasi va trainer tizimi uchun amal qiladi.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Terms;
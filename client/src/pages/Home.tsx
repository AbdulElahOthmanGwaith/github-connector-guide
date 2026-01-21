import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Code2, Zap, Lightbulb, GitBranch, Search, Settings, Rocket } from "lucide-react";
import { useState } from "react";

/**
 * GitHub Connector Guide - دليل موصل GitHub
 * موقع شامل يعرض ميزات موصل GitHub واقتراحات لمشاريع جديدة
 */
export default function Home() {
  const [activeTab, setActiveTab] = useState("features");

  const features = [
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: "إدارة المستودعات",
      description: "إنشاء واستنساخ وسرد وعرض تفاصيل المستودعات",
      commands: ["gh repo create", "gh repo clone", "gh repo list", "gh repo view"]
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "البحث والاستعلام",
      description: "البحث عن المستودعات والقضايا وطلبات السحب",
      commands: ["gh search repos", "gh search issues", "gh search prs"]
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "واجهة برمجة التطبيقات",
      description: "تنفيذ استدعاءات مخصصة لـ GitHub REST و GraphQL",
      commands: ["gh api", "gh api --paginate", "gh api --input"]
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "المصادقة والإعداد",
      description: "إدارة جلسات المصادقة والتحقق من حالة الاتصال",
      commands: ["gh auth login", "gh auth status", "gh config set"]
    }
  ];

  const projectIdeas = [
    {
      category: "الذكاء الاصطناعي المحلي",
      icon: <Lightbulb className="w-5 h-5" />,
      projects: [
        {
          title: "مساعد برمجي مخصص",
          description: "بناء مساعد برمجي يعمل محلياً باستخدام Ollama أو Continue",
          tags: ["AI", "Coding", "Local"]
        },
        {
          title: "منصة تحليل البيانات",
          description: "ربط نماذج اللغة الكبيرة مع قواعد البيانات المحلية",
          tags: ["AI", "Data", "Analytics"]
        }
      ]
    },
    {
      category: "أدوات المطورين",
      icon: <Zap className="w-5 h-5" />,
      projects: [
        {
          title: "أدوات أتمتة بـ Rust",
          description: "بناء أدوات أتمتة سريعة باستخدام لغة Rust",
          tags: ["Rust", "Performance", "Automation"]
        },
        {
          title: "قوالب Astro عربية",
          description: "قوالب جاهزة للمحتوى مع دعم كامل للعربية",
          tags: ["Astro", "Arabic", "Content"]
        }
      ]
    },
    {
      category: "المحتوى العربي",
      icon: <Rocket className="w-5 h-5" />,
      projects: [
        {
          title: "معجم تقني تفاعلي",
          description: "جمع وترجمة المصطلحات التقنية الحديثة",
          tags: ["Arabic", "Tech", "Dictionary"]
        },
        {
          title: "مكتبة NLP عربية",
          description: "مكتبة بايثون لمعالجة النصوص العربية",
          tags: ["NLP", "Arabic", "Python"]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <GitBranch className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">GitHub Connector</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">دليل موصل GitHub</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            الذهاب إلى GitHub
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 hover:bg-blue-100">
            دليل شامل لموصل GitHub
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            إتقن موصل GitHub من سطر الأوامر
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            اكتشف كيفية استخدام GitHub CLI (gh) لإدارة مستودعاتك والتفاعل مع GitHub مباشرة من الطرفية، بدون الحاجة إلى المتصفح.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              استكشف الميزات
            </Button>
            <Button size="lg" variant="outline">
              اقرأ الأمثلة
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="features">الميزات الأساسية</TabsTrigger>
            <TabsTrigger value="examples">أمثلة عملية</TabsTrigger>
            <TabsTrigger value="ideas">أفكار مشاريع</TabsTrigger>
          </TabsList>

          {/* Features Tab */}
          <TabsContent value="features" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <Card key={idx} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {feature.commands.map((cmd, i) => (
                        <div key={i} className="p-2 bg-slate-100 dark:bg-slate-800 rounded font-mono text-sm text-slate-700 dark:text-slate-300">
                          {cmd}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Examples Tab */}
          <TabsContent value="examples" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>جلب معلومات المستخدم</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <div>$ gh api user</div>
                    <div className="text-slate-400 mt-2">
                      {"{"}
                      <div className="ml-4">
                        "login": "AbdulElahOthmanGwaith",
                        <br />
                        "name": "AbdulElahOthmanAhmedGwaith",
                        <br />
                        "public_repos": 247,
                        <br />
                        "followers": 4
                      </div>
                      {"}"}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>البحث عن المستودعات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <div>$ gh search repos python --sort stars</div>
                    <div className="text-slate-400 mt-2">
                      donnemartin/system-design-primer
                      <br />
                      ⭐ 332,786 stars
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>إنشاء مستودع</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <div>$ gh repo create my-project --public</div>
                    <div className="text-green-400 mt-2">✓ Created repository</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>إنشاء قضية</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <div>$ gh issue create --title "Bug fix"</div>
                    <div className="text-green-400 mt-2">✓ Issue #1 created</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Ideas Tab */}
          <TabsContent value="ideas" className="space-y-8">
            {projectIdeas.map((category, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {category.projects.map((project, pIdx) => (
                    <Card key={pIdx} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, tIdx) => (
                            <Badge key={tIdx} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <Card className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-800 border-0 text-white">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-white">ابدأ مشروعك الجديد اليوم</CardTitle>
            <CardDescription className="text-blue-100">
              استخدم GitHub CLI لإنشاء ومدارة مستودعاتك بكفاءة
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center gap-4">
            <Button size="lg" variant="secondary">
              إنشاء مستودع
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              اقرأ التوثيق
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur">
        <div className="container py-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">عن الدليل</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                دليل شامل لموصل GitHub (gh CLI) يتضمن أمثلة عملية واقتراحات لمشاريع مبتكرة.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">الموارد</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-blue-600">توثيق GitHub CLI</a></li>
                <li><a href="#" className="hover:text-blue-600">أمثلة الأوامر</a></li>
                <li><a href="#" className="hover:text-blue-600">أفكار المشاريع</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">المتابعة</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                تابع آخر التحديثات والأفكار الجديدة على GitHub
              </p>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2026 GitHub Connector Guide - دليل موصل GitHub | جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

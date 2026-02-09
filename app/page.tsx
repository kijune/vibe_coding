"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Project = {
  title: string;
  description: string;
  detail: string;
  tags: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    title: "프로젝트 이름 1",
    description:
      "이 프로젝트에서 무엇을 만들었는지, 어떤 문제를 해결했는지 1~2문장으로 요약해 보세요.",
    detail:
      "여기에 프로젝트의 전체 스토리를 적어두세요. 어떤 문제 상황에서 출발했는지, 기술 선택 이유, 핵심 아키텍처, 시행착오와 배운 점, 성과(지표/사용자 피드백)까지 서술하면 좋습니다.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    links: [
      { label: "GitHub", href: "https://github.com/" },
      { label: "Demo", href: "https://example.com" },
    ],
  },
  {
    title: "프로젝트 이름 2",
    description:
      "핵심 기능/기술 스택/성과(성능 개선, 사용자 수, 자동화 등)를 짧게 적어두면 좋아요.",
    detail:
      "상세 설명에는 구현한 주요 기능, 사용한 라이브러리, 성능 최적화나 장애 대응 경험 등 ‘어떤 판단을 했는지’를 중심으로 정리해 보세요. 팀 프로젝트라면 담당 역할과 협업 방식도 함께 적어두면 좋습니다.",
    tags: ["React", "Node.js"],
    links: [{ label: "글/회고", href: "https://example.com" }],
  },
  {
    title: "프로젝트 이름 3",
    description:
      "팀 프로젝트라면 맡은 역할과 기여도를 같이 적어두면 포트폴리오 완성도가 올라가요.",
    detail:
      "기술적인 부분뿐 아니라 목표 설정, 일정 관리, 코드 리뷰, 문서화 등 비기술적인 기여도 함께 적어두면 프로젝트의 맥락을 이해하는 데 도움이 됩니다.",
    tags: ["Python", "FastAPI"],
    links: [{ label: "문서", href: "https://example.com" }],
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="space-y-16">
      <section>
        <Card className="p-6 sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="flex-1 space-y-6">
              <Badge className="inline-flex w-fit items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                업데이트 중인 포트폴리오
              </Badge>

              <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                첫 바이브 코딩 -&gt;
                <br />
                내 코딩 결과물을 한 곳에 모아두는 포트폴리오
              </h1>

              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                이 사이트는 프로젝트(앱/서비스/라이브러리/토이프로젝트), 기술 스택, 회고를
                한 번에 정리하기 위한 뼈대입니다. 아래 카드들을 내 프로젝트로 바꿔
                채워 넣으면 바로 포트폴리오가 됩니다.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href="#projects">프로젝트 보러가기</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#contact">연락하기</a>
                </Button>
              </div>

              <Card className="mt-2 border-dashed bg-muted/40 text-sm text-muted-foreground">
                <CardContent className="p-4">
                  <p className="font-medium text-foreground">빠른 수정 팁</p>
                  <p className="mt-1">
                    `app/page.tsx`의 <span className="font-mono">projects</span>{" "}
                    배열을 내 프로젝트로 수정하면 카드가 자동으로 렌더링됩니다.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="relative mt-2 h-48 w-full overflow-hidden rounded-2xl border border-border bg-muted sm:mt-0 sm:h-56 sm:w-80">
              <Image
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
                alt="노트북으로 코드를 작성하는 개발자"
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Card>
      </section>

      <section id="projects" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">프로젝트</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            내가 만든 것 / 해결한 문제 / 사용한 기술 / 링크를 카드 형태로 정리합니다.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p, index) => (
            <Card
              key={p.title}
              className="group overflow-hidden transition-colors hover:bg-muted/40"
            >
              <div className="relative h-40 w-full overflow-hidden bg-muted">
                <Image
                  src={
                    [
                      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
                      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=800&q=80",
                      "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?auto=format&fit=crop&w=800&q=80",
                    ][index % 3]
                  }
                  alt={`${p.title} 미리보기 이미지`}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(p)}
                  className="text-left"
                >
                  <CardTitle className="text-lg underline-offset-4 hover:underline">
                    {p.title}
                  </CardTitle>
                </button>
                <Badge className="shrink-0 bg-accent text-accent-foreground">
                  결과물
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  {p.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge
                      key={t}
                      className="bg-background text-xs text-muted-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="skills" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">스킬</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            자주 쓰는 기술을 카테고리별로 정리해 두면 좋아요.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Frontend",
              items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
            },
            { title: "Backend", items: ["Node.js", "REST API", "DB"] },
            { title: "Etc", items: ["Git", "CI/CD", "Testing", "Docs"] },
          ].map((g) => (
            <Card key={g.title} className="p-6">
              <CardHeader className="p-0">
                <CardTitle className="text-sm">{g.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 pt-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      {it}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">소개</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            짧고 명확하게 “어떤 개발자인지”를 설명해 주세요.
          </p>
        </div>

        <Card className="p-6 sm:p-8">
          <p className="text-sm leading-7 text-muted-foreground">
            안녕하세요. 저는 문제를 정의하고, 빠르게 실험하고, 유지보수 가능한 코드로
            제품을 만드는 것을 좋아하는 개발자입니다. 이 섹션에는 관심 분야,
            경험(인턴/동아리/프로젝트), 그리고 일하는 방식(커뮤니케이션/문서화/테스트)을
            적어두면 좋습니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
            <Button size="sm" asChild>
              <a href="#projects">프로젝트로 증명하기</a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href="#contact">연락하기</a>
            </Button>
          </div>
        </Card>
      </section>

      <section id="contact" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">연락</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            이메일/깃허브/링크드인 등 연결 링크를 걸어두세요.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="transition-colors hover:bg-muted/40">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-foreground">이메일</p>
              <p className="mt-2 text-sm text-muted-foreground">
                you@example.com
              </p>
            </CardContent>
          </Card>
          <Card className="transition-colors hover:bg-muted/40">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-foreground">GitHub</p>
              <p className="mt-2 text-sm text-muted-foreground">
                github.com/your-id
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-background text-foreground shadow-lg">
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  프로젝트 상세
                </p>
                <h2 className="mt-1 text-lg font-semibold">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                닫기
              </button>
            </div>

            <div className="space-y-4 px-6 py-5">
              <p className="text-sm leading-6 text-muted-foreground">
                {selectedProject.detail}
              </p>

              <div className="space-y-2 text-sm">
                <p className="font-medium">사용 기술</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <Badge
                      key={t}
                      className="bg-background text-xs text-muted-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <p className="font-medium">링크</p>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-border px-6 py-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProject(null)}
              >
                닫기
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

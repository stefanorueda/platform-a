import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projectCover } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { ProjectWithStats } from "@/lib/demo/repository";

type ProjectCardProps = {
  project: ProjectWithStats;
  href?: string;
};

function daysUntil(date: string | null | undefined) {
  if (!date) return null;
  const diff = Math.ceil(
    (new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  if (diff < 0) return "Closed";
  if (diff === 0) return "Due today";
  if (diff === 1) return "1 day left";
  return `${diff} days left`;
}

export function ProjectCard({ project, href }: ProjectCardProps) {
  const link = href ?? `/projects/${project.id}`;
  const deadline = daysUntil(project.bidding_deadline);

  return (
    <Link href={link}>
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-pa-lg">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={projectCover(project)}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {project.bid_count > 0 && (
            <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-pa-card/95 px-2.5 py-1 text-xs font-medium text-pa-text shadow-pa">
              <Users className="h-3 w-3" />
              {project.bid_count} bid{project.bid_count !== 1 ? "s" : ""}
            </div>
          )}
        </div>
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base line-clamp-2">
              {project.title.replace("[DEMO] ", "")}
            </CardTitle>
            <Badge
              variant={
                project.status === "awarded"
                  ? "success"
                  : project.status === "bidding"
                    ? "accent"
                    : "default"
              }
            >
              {project.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm text-pa-text-sec">
          <p className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {project.city}, {project.state}
            {project.project_type && (
              <span className="text-pa-muted">
                · {project.project_type.replace(/_/g, " ")}
              </span>
            )}
          </p>
          <p className="font-medium text-pa-text">
            {formatCurrency(project.budget_min)} – {formatCurrency(project.budget_max)}
          </p>
          {project.lowest_bid != null && (
            <p className="text-pa-accent">
              Lowest bid: {formatCurrency(project.lowest_bid)}
            </p>
          )}
          {deadline && (
            <p className="flex items-center gap-1 text-pa-muted">
              <Clock className="h-3.5 w-3.5" />
              {deadline}
              {project.bidding_deadline && (
                <span className="hidden sm:inline">
                  · due {formatDate(project.bidding_deadline)}
                </span>
              )}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

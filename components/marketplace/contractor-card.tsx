import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

type ContractorDirectoryEntry = {
  id: string;
  company_name: string;
  area: string;
  specialty: string;
  verification_status: string;
  average_rating: number;
  review_count: number;
  years_in_business?: number | null;
  license_number?: string | null;
};

type ContractorCardProps = {
  contractor: ContractorDirectoryEntry;
  href?: string;
};

export function ContractorCard({ contractor, href }: ContractorCardProps) {
  const content = (
    <Card className="h-full transition-shadow hover:shadow-pa-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Avatar name={contractor.company_name} kind="company" size="lg" />
          <Badge
            variant={
              contractor.verification_status === "verified" ? "success" : "default"
            }
          >
            {contractor.verification_status}
          </Badge>
        </div>
        <CardTitle className="text-lg">{contractor.company_name}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" /> {contractor.area}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-pa-text-sec">
        <p>{contractor.specialty}</p>
        <p className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-pa-warm text-pa-warm" />
          {contractor.average_rating} · {contractor.review_count} reviews
        </p>
        {contractor.years_in_business && (
          <p>
            {contractor.years_in_business} years in business
            {contractor.license_number && ` · License ${contractor.license_number}`}
          </p>
        )}
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

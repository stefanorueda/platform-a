import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { getHomeownerConversations } from "@/server/actions/projects";
import { formatRelativeDate } from "@/lib/utils";

export default async function MessagesPage() {
  const conversations = await getHomeownerConversations();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Messages</h1>
      {!conversations.length ? (
        <EmptyState title="No conversations" description="Messages tied to projects, bids, and RFQs will appear here." />
      ) : (
        <div className="space-y-3">
          {conversations.map((conv) => (
            <Card key={conv.id}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-base">{conv.subject}</CardTitle>
                    <CardDescription>
                      {conv.participant_name} · {conv.project_title}
                    </CardDescription>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {conv.unread_count > 0 && <Badge variant="accent">{conv.unread_count} new</Badge>}
                    <span className="text-xs text-pa-text-sec">{formatRelativeDate(conv.last_message_at)}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-pa-text-sec">
                Tap to open conversation — messaging UI connects when Supabase is configured.
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

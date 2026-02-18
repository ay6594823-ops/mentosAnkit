"use client";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
  useChatRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { Thread } from "@/components/assistant-ui/thread";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ThreadListSidebar } from "@/components/assistant-ui/threadlist-sidebar";
import { Separator } from "@/components/ui/separator";

export const Assistant = () => {
  const runtime = useChatRuntime({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    transport: new AssistantChatTransport({
      api: "/api/chat",
    }),
  });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <SidebarProvider>
        {/* MAIN CONTAINER */}
        <div className="flex h-dvh w-full pr-0.5 text-green-400">
          <ThreadListSidebar />

          <SidebarInset>
            {/* HEADER */}
            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="mr-2 h-4" />

              {/* CENTER RAINBOW TITLE */}
              <div className="flex-1 text-center">
                <h1 className="text-xl font-extrabold tracking-widest bg-gradient-to-r from-red-500 via-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
                   Aꪀׁׅƙׁׅ֑ꪱׁׅtׁׅ AI Pꭈׁׅᨵׁׅյׁׅꫀׁׅܻᝯׁtׁׅ
                </h1>
              </div>
            </header>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-hidden text-blue-400">
              <Thread />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AssistantRuntimeProvider>
  );
};


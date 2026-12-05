"use client";
import { Eye, Monitor, Smartphone, Tablet, User } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { CodeBlockContent } from "@/components/ai-elements/code-block";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getFileContentByPath } from "@/lib/modules/file/file.api";
import { getFramesFeed } from "@/lib/modules/frames/frames.api";
import { FramesFeedResponse } from "@/lib/modules/frames/frames.types";

import { FramesSidebar } from "./sidebar";

const DEVICE_WIDTHS = {
  mobile: "390px",
  tablet: "768px",
  desktop: "100%",
} as const;

type Device = keyof typeof DEVICE_WIDTHS;
const DeviceTabs = ({
  device,
  setDevice,
}: {
    device: Device;
    setDevice: Dispatch<SetStateAction<Device>>;
  }) => {
  return (
    <Tabs
      value={device}
      onValueChange={(v) => setDevice(v as Device)}
      className="hidden md:block"
    >
      <TabsList className="bg-muted/50 border shadow-sm">
        <TabsTrigger
          value="mobile"
          className="data-[state=active]:bg-background"
        >
          <Smartphone className="h-4 w-4" />
        </TabsTrigger>
        <TabsTrigger
          value="tablet"
          className="data-[state=active]:bg-background"
        >
          <Tablet className="h-4 w-4" />
        </TabsTrigger>
        <TabsTrigger
          value="desktop"
          className="data-[state=active]:bg-background"
        >
          <Monitor className="h-4 w-4" />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export const FramesContent = () => {
  const [device, setDevice] = useState<Device>("desktop");
  const [frames, setFrames] = useState<FramesFeedResponse[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFetching, setIsFetching] = useState(true);
  const [codePreview, setCodePreview] = useState(false);
  const [code, setCode] = useState("");

  useEffect(() => { fetchFrames() }, []);

  async function fetchFrames() {
    setIsFetching(true);
    let framesToFetch = frames.length ? frames.length : 8;
    if (framesToFetch > 120) {
      framesToFetch = 128;
    }
    try {
      const frames = await getFramesFeed(framesToFetch);
      setFrames((prev) => [...prev, ...frames]);
    } catch (error) {
      console.error("Failed to fetch frames:", error);
    }
    setIsFetching(false);
  }

  async function switchPrevFrame() {
    if (currentIdx == 0) return;
    setCodePreview(false);
    setCurrentIdx((prev) => prev - 1);
  }

  async function switchNextFrame() {
    if (currentIdx >= frames.length - 4) await fetchFrames();
    setCodePreview(false);
    setCurrentIdx((prev) => prev + 1);
  }

  async function handleCodePreview() {
    if (codePreview) {
      setCode("");
      setCodePreview(false);
      return;
    }
    try {
      const res = await getFileContentByPath(frames[currentIdx].path);
      if (res) {
        setCode(await res.text());
        setCodePreview(true);
      }
    } catch {
      toast.error("Failed to get code");
    }
  };

  function handleReload() {
    if (iframeRef.current) {
      iframeRef.current.src = frames[currentIdx].url;
    }
  };

  if (frames.length === 0 && !isFetching) {
    console.log("isFetching", isFetching);
    return (
      <div className="h-screen flex items-center justify-center text-muted-foreground bg-muted/10">
        No frames available
      </div>
    );
  }

  return (
    <FramesSidebar
      codePreview={codePreview}
      handleCodePreview={handleCodePreview}
      frame={frames[currentIdx]}
      switchPrevFrame={switchPrevFrame}
      switchNextFrame={switchNextFrame}
      handleReload={handleReload}
      isFetching={isFetching}
    >
      <div className="h-full flex flex-col p-4 gap-2 bg-muted/20">
        <div className="flex items-center justify-between">
          <DeviceTabs device={device} setDevice={setDevice} />
        </div>

        <div className="flex-1 min-h-0 bg-muted-foreground/5 rounded-md flex justify-center w-full relative">
          <div
            className={`h-full w-full overflow-y-auto ${codePreview ? "" : "hidden"}`}
          >
            <CodeBlockContent code={code} showLineNumbers language={"html"} />
          </div>

          <div
            className={`h-full transition-[width] duration-500 ease-in-out relative group ${codePreview ? "hidden" : ""}`}
            style={{ width: DEVICE_WIDTHS[device] }}
          >
            <div
              className="absolute -inset-0.5 bg-linear-to-b from-border/50 
              to-border/10 rounded-[1.2rem] blur-[2px] opacity-20 group-hover:opacity-40 transition-opacity"
            />
            <div className="h-full w-full rounded-md border  shadow-2xl relative overflow-hidden">
              {isFetching ? (
                <div className="h-screen flex items-center justify-center text-muted-foreground bg-muted/10">
                  Leading frames...
                </div>
              ) : (
                  <iframe
                    ref={iframeRef}
                    src={frames[currentIdx].url}
                    className={`h-full w-full ${codePreview ? "hidden" : ""}`}
                    title="Block preview"
                    loading="lazy"
                  />
                )}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between w-fit gap-4">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm">{isFetching ? "-" : frames[currentIdx].user}</p>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm">{isFetching ? "-" : frames[currentIdx].views}</p>
          </div>
        </div>
      </div>
    </FramesSidebar>
  );
};

import { LinkedinPostGenerator } from "@/components/linkedin-post-generator";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">LinkedIn Post Generator</h1>
          <p className="text-muted-foreground text-xl">Create engaging LinkedIn posts with AI-powered assistance</p>
        </div>
        <LinkedinPostGenerator />
      </div>
    </main>
  );
}

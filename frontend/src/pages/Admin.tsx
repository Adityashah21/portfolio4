import React, { useState, useEffect } from "react";
import { PortfolioData, PortfolioTable } from "../types";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  login,
  register,
  getStoredUser,
  clearAuthSession,
  addItem,
  updateItem,
  deleteItem,
  uploadFile,
  updateResume,
  resetResume,
  getImageUrl,
} from "../lib/api";
import { toast } from "sonner";
import {
  Trash2,
  Upload,
  CheckCircle2,
  FileText,
  FileUp,
  ExternalLink,
  Download,
  Pencil,
  X,
  ArrowLeft,
  LogOut,
  Shield,
} from "lucide-react";

interface AdminProps {
  data: PortfolioData;
  onRefresh: () => void;
  onNavigateHome: () => void;
}

interface TableConfig {
  title: string;
  fields: {
    key: string;
    label: string;
    type?: "textarea" | "number" | "list" | "text" | "file";
  }[];
  display: (item: any) => string;
}

const tableConfigs: Record<PortfolioTable, TableConfig> = {
  projects: {
    title: "Projects",
    fields: [
      { key: "title", label: "Title" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "tech", label: "Tech (comma separated)", type: "list" },
      { key: "live_url", label: "Live link" },
      { key: "repo_url", label: "GitHub link" },
      { key: "image_url", label: "Project Image (Upload or URL)" },
    ],
    display: (item) => String(item.title),
  },
  skills: {
    title: "Skills",
    fields: [
      { key: "name", label: "Skill" },
      { key: "category", label: "Category" },
      { key: "level", label: "Proficiency 0-100 (optional)", type: "number" },
    ],
    display: (item) =>
      item.category ? `${item.name} · ${item.category}` : String(item.name),
  },
  certifications: {
    title: "Certifications",
    fields: [
      { key: "title", label: "Title" },
      { key: "issuer", label: "Issuer" },
      { key: "issued_on", label: "Date (e.g. Mar 2026)" },
      { key: "credential_url", label: "Credential link" },
      { key: "image_url", label: "Certificate Image / PDF (Upload or URL)" },
    ],
    display: (item) => `${item.title} — ${item.issuer}`,
  },
  interests: {
    title: "Focus Areas",
    fields: [
      { key: "name", label: "Topic" },
      { key: "emoji", label: "Icon / Emoji (optional)" },
    ],
    display: (item) => `${item.emoji ? item.emoji + " " : ""}${item.name}`,
  },
};

export const Admin: React.FC<AdminProps> = ({
  data,
  onRefresh,
  onNavigateHome,
}) => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [authMode, setAuthMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<PortfolioTable | "resume">("projects");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUrlInput, setResumeUrlInput] = useState("");
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    const user = getStoredUser();
    if (user) {
      setCurrentUser(user);
    }
    setIsReady(true);
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);

    try {
      if (authMode === "in") {
        const res = await login(email, password);
        setCurrentUser(res.user);
        toast.success("Signed in successfully.");
      } else {
        const res = await register(email, password);
        setCurrentUser(res.user);
        toast.success("Account created with admin access.");
      }
    } catch (err: any) {
      toast.error(err.message || "Authentication failed");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = () => {
    clearAuthSession();
    setCurrentUser(null);
    toast.info("Signed out.");
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await uploadFile(file);
      setFormData((prev) => ({ ...prev, [key]: res.url }));
      toast.success(`Uploaded: ${file.name}`);
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleResumeUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile && !resumeUrlInput.trim()) {
      toast.error("Please select a PDF file or enter a resume URL");
      return;
    }

    setUploadingResume(true);
    try {
      await updateResume(resumeFile || resumeUrlInput.trim());
      toast.success("Resume updated successfully.");
      setResumeFile(null);
      setResumeUrlInput("");
      onRefresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to update resume");
    } finally {
      setUploadingResume(false);
    }
  };

  const handleStartEdit = (item: any) => {
    if (activeTab === "resume") return;
    setEditingId(String(item.id));
    const config = tableConfigs[activeTab];
    const newForm: Record<string, string> = {};
    for (const f of config.fields) {
      if (item[f.key] !== undefined && item[f.key] !== null) {
        if (f.type === "list" && Array.isArray(item[f.key])) {
          newForm[f.key] = item[f.key].join(", ");
        } else {
          newForm[f.key] = String(item[f.key]);
        }
      } else {
        newForm[f.key] = "";
      }
    }
    setFormData(newForm);
    window.scrollTo({ top: 100, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "resume") return;
    const config = tableConfigs[activeTab];
    const items = data[activeTab] || [];
    const payload: any = editingId ? {} : { sort_order: items.length + 1 };

    for (const f of config.fields) {
      const val = (formData[f.key] ?? "").trim();
      if (f.type === "number") {
        payload[f.key] = Math.max(0, Math.min(100, Number(val) || 0));
      } else if (f.type === "list") {
        payload[f.key] = val
          ? val
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
      } else {
        payload[f.key] = val;
      }
    }

    try {
      if (editingId) {
        await updateItem(activeTab, editingId, payload);
        toast.success("Updated successfully.");
        setEditingId(null);
      } else {
        await addItem(activeTab, payload);
        toast.success("Added successfully.");
      }
      setFormData({});
      onRefresh();
    } catch (err: any) {
      toast.error(
        err.message || (editingId ? "Failed to update item" : "Failed to add item")
      );
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (activeTab === "resume") return;
    try {
      await deleteItem(activeTab, id);
      if (editingId === id) {
        setEditingId(null);
        setFormData({});
      }
      toast.success("Deleted.");
      onRefresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete");
    }
  };

  if (!isReady) return null;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <header className="border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-xl">
        <div className="container-shell flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
              <Shield className="size-4" />
            </span>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-zinc-100">
                Portfolio Console
              </h1>
              <p className="text-[11px] text-zinc-500">
                Content &amp; Resume Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onNavigateHome}>
              <ArrowLeft className="size-3.5" />
              <span>Back to Portfolio</span>
            </Button>
            {currentUser && (
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="size-3.5" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container-shell py-10 md:py-14">
        {!currentUser ? (
          <form
            onSubmit={handleAuth}
            className="surface-card mx-auto mt-10 max-w-sm space-y-5 rounded-2xl p-7"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                Admin Access
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100">
                {authMode === "in" ? "Sign in to manage content" : "Create admin account"}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Manage projects, certifications, skills, and your public resume.
              </p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="text-xs font-medium text-zinc-300">
                  Email
                </label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="text-xs font-medium text-zinc-300">
                  Password
                </label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  autoComplete={authMode === "in" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={authLoading}
            >
              {authLoading
                ? "Please wait..."
                : authMode === "in"
                ? "Sign in"
                : "Create account"}
            </Button>

            <button
              type="button"
              className="w-full text-center text-xs text-zinc-400 transition-colors hover:text-zinc-200"
              onClick={() => setAuthMode(authMode === "in" ? "up" : "in")}
            >
              {authMode === "in"
                ? "First time? Create the admin account"
                : "Already have an account? Sign in"}
            </button>
          </form>
        ) : (
          <div className="space-y-8">
            {/* Navigation tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4">
              {(Object.keys(tableConfigs) as PortfolioTable[]).map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    setActiveTab(tab);
                    setEditingId(null);
                    setFormData({});
                  }}
                >
                  {tableConfigs[tab].title}
                </Button>
              ))}
              <Button
                variant={activeTab === "resume" ? "primary" : "ghost"}
                size="sm"
                onClick={() => {
                  setActiveTab("resume");
                  setEditingId(null);
                  setFormData({});
                }}
              >
                <FileText className="size-3.5" />
                <span>Resume</span>
              </Button>
            </div>

            {activeTab === "resume" ? (
              <div className="surface-card space-y-6 rounded-2xl p-6 sm:p-8">
                <div className="border-b border-white/[0.08] pb-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                    Resume Management
                  </p>
                  <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-100">
                    Manage Public Resume
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    Upload a new PDF resume or enter a direct document URL. All Download Resume buttons across the portfolio serve this version.
                  </p>
                </div>

                {/* Current Active Resume */}
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Current Active Resume
                    </span>
                    <div className="mt-1.5 flex items-center gap-2.5">
                      <FileText className="size-4 shrink-0 text-blue-400" />
                      <span className="truncate text-sm font-medium text-zinc-100">
                        {data.resume_url || "/resume.pdf"}
                      </span>
                      <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                        {data.resume_url && data.resume_url !== "/resume.pdf"
                          ? "Custom"
                          : "Default"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={getImageUrl(data.resume_url || "/resume.pdf")}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink className="size-3.5" />
                        <span>Preview</span>
                      </a>
                    </Button>
                    <Button asChild variant="secondary" size="sm">
                      <a
                        href={getImageUrl(data.resume_url || "/resume.pdf")}
                        download="Aditya_Shah_Resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Download className="size-3.5" />
                        <span>Download</span>
                      </a>
                    </Button>
                    {data.resume_url && data.resume_url !== "/resume.pdf" && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={async () => {
                          await resetResume();
                          toast.success("Resume reset to default (/resume.pdf)");
                          onRefresh();
                        }}
                      >
                        Reset Default
                      </Button>
                    )}
                  </div>
                </div>

                {/* Upload Form */}
                <form onSubmit={handleResumeUpload} className="space-y-5">
                  <div className="relative rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center transition-colors hover:border-blue-500/40 hover:bg-blue-500/[0.03]">
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setResumeFile(file);
                          setResumeUrlInput("");
                        }
                      }}
                    />
                    <div className="pointer-events-none flex flex-col items-center justify-center gap-2">
                      <FileUp className="size-7 text-blue-400" />
                      <span className="text-sm font-medium text-zinc-200">
                        {resumeFile
                          ? resumeFile.name
                          : "Click or drag & drop a PDF resume"}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {resumeFile
                          ? `${(resumeFile.size / 1024).toFixed(1)} KB — Ready to upload`
                          : "PDF documents up to 15 MB"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/[0.08]" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Or direct URL
                    </span>
                    <div className="h-px flex-1 bg-white/[0.08]" />
                  </div>

                  <Input
                    type="url"
                    placeholder="https://res.cloudinary.com/... or https://drive.google.com/..."
                    value={resumeUrlInput}
                    onChange={(e) => {
                      setResumeUrlInput(e.target.value);
                      if (e.target.value) setResumeFile(null);
                    }}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={uploadingResume || (!resumeFile && !resumeUrlInput.trim())}
                  >
                    {uploadingResume ? "Uploading & Updating..." : "Save & Update Resume"}
                  </Button>
                </form>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                {/* Form panel */}
                <form
                  onSubmit={handleSaveItem}
                  className="surface-card h-fit space-y-4 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <h2 className="text-sm font-semibold text-zinc-100">
                      {editingId ? "Edit" : "Add"}{" "}
                      {tableConfigs[activeTab as PortfolioTable].title}
                    </h2>
                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <X className="size-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>

                  {tableConfigs[activeTab as PortfolioTable].fields.map((field) => {
                    if (field.type === "textarea") {
                      return (
                        <div key={field.key} className="space-y-1.5">
                          <label className="text-xs text-zinc-400">
                            {field.label}
                          </label>
                          <Textarea
                            placeholder={field.label}
                            value={formData[field.key] ?? ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                [field.key]: e.target.value,
                              })
                            }
                          />
                        </div>
                      );
                    }

                    if (field.key === "image_url") {
                      return (
                        <div key={field.key} className="space-y-1.5">
                          <label className="text-xs text-zinc-400">
                            {field.label}
                          </label>
                          <Input
                            type="text"
                            placeholder="https://... or upload below"
                            value={formData[field.key] ?? ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                [field.key]: e.target.value,
                              })
                            }
                          />
                          <div className="flex items-center justify-between pt-1 text-xs">
                            <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-blue-400 hover:text-blue-300">
                              <Upload className="size-3.5" />
                              <span>Upload file</span>
                              <input
                                type="file"
                                accept="image/*,.pdf"
                                className="hidden"
                                disabled={uploading}
                                onChange={(e) => handleFileUpload(e, field.key)}
                              />
                            </label>
                            {uploading && (
                              <span className="font-mono text-[11px] text-zinc-400 animate-pulse">
                                Uploading...
                              </span>
                            )}
                            {formData[field.key] && !uploading && (
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                                <CheckCircle2 className="size-3.5" /> Attached
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={field.key} className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          {field.label}
                        </label>
                        <Input
                          type={field.type === "number" ? "number" : "text"}
                          placeholder={field.label}
                          required={
                            field ===
                            tableConfigs[activeTab as PortfolioTable].fields[0]
                          }
                          value={formData[field.key] ?? ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [field.key]: e.target.value,
                            })
                          }
                        />
                      </div>
                    );
                  })}

                  {editingId ? (
                    <div className="flex gap-2 pt-2">
                      <Button type="submit" variant="primary" className="flex-1">
                        Save Changes
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button type="submit" variant="primary" className="w-full mt-2">
                      Add {tableConfigs[activeTab as PortfolioTable].title.slice(0, -1)}
                    </Button>
                  )}
                </form>

                {/* Items list */}
                <div className="space-y-3">
                  {((data[activeTab as PortfolioTable] || []) as any[]).map(
                    (item: any) => (
                      <div
                        key={String(item.id)}
                        className={`surface-card flex items-center justify-between gap-4 rounded-xl p-4 transition-colors ${
                          editingId === String(item.id)
                            ? "border-blue-500/60 bg-blue-500/[0.06]"
                            : ""
                        }`}
                      >
                        <span className="truncate text-sm font-medium text-zinc-200">
                          {tableConfigs[activeTab as PortfolioTable].display(item)}
                        </span>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Edit"
                            title="Edit item"
                            onClick={() => handleStartEdit(item)}
                          >
                            <Pencil className="size-3.5" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            aria-label="Delete"
                            title="Delete item"
                            onClick={() => handleDeleteItem(String(item.id))}
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    )
                  )}
                  {((data[activeTab as PortfolioTable] || []) as any[]).length ===
                    0 && (
                    <div className="surface-card rounded-xl p-8 text-center text-sm text-zinc-500">
                      No items yet. Use the form to add your first entry.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

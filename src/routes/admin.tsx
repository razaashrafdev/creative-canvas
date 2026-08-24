import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import {
  Briefcase,
  MessageSquare,
  Settings,
  LogOut,
  Plus,
  Layers,
  Mail,
  Hash,
  User,
  Menu,
  ExternalLink,
  ImageIcon,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronLeft,
  ChevronRight,
  Trash2,
  CheckCircle,
  X,
  Loader2,
} from "lucide-react";
import { SidePanel } from "@/components/admin/SidePanel";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { FormField, Input } from "@/components/admin/FormField";
import { useProjects, type Project } from "@/hooks/useProjects";
import { useServices, type Service } from "@/hooks/useServices";
import { useTestimonials, type Testimonial } from "@/hooks/useTestimonials";
import { useSettings } from "@/hooks/useSettings";
import { useUpload } from "@/hooks/useUpload";
import { getAdminFromStorage, clearAdminStorage } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    const admin = getAdminFromStorage();
    if (!admin) {
      throw redirect({ to: "/login" });
    }
  },
  component: AdminPage,
});

/* ─── Tab type ─── */
type Tab = "services" | "projects" | "testimonials" | "settings";

/* ─── Sidebar items ─── */
const nav: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "services", label: "Services", icon: <Layers className="h-4 w-4" /> },
  { id: "projects", label: "Projects", icon: <Briefcase className="h-4 w-4" /> },
  { id: "testimonials", label: "Testimonials", icon: <MessageSquare className="h-4 w-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

/* ─── Toast types ─── */
type Toast = { id: number; message: string };

/* ─── Form types ─── */
type ServiceForm = { title: string; description: string; icon: string };
type ProjectForm = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  brief: string;
  role: string;
  deliverables: string;
  description: string;
  technologies: string;
  features: string;
  live_url: string;
  github_url: string;
  cover: string;
  coverPublicId: string;
};
type TestimonialForm = { quote: string; name: string; role: string; avatar: string; avatarPublicId: string };

function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("services");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  /* ── Upload hook ── */
  const { uploadImage, deleteImage, uploading: uploadLoading } = useUpload();

  /* ── Settings from API ── */
  const { designer: designerData, loading: settingsLoading, updateSettings } = useSettings();
  const [whatsappNumber, setWhatsappNumber] = useState(designerData.whatsappNumber);

  /* ── Services from API ── */
  const { services: servicesList, loading: servicesLoading, addService, updateService, deleteService } = useServices();

  /* ── Projects from API ── */
  const { projects: projectsList, loading: projectsLoading, addProject, updateProject, deleteProject, refetch: refetchProjects } = useProjects();

  /* ── Toast state ── */
  const [toasts, setToasts] = useState<Toast[]>([]);
  const addToast = useCallback((message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);
  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ── Service state ── */
  const [serviceModal, setServiceModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deleteServiceTarget, setDeleteServiceTarget] = useState<Service | null>(null);
  const [viewServiceTarget, setViewServiceTarget] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceForm>({
    title: "",
    description: "",
    icon: "Star",
  });

  /* ── Project state ── */
  const [projectModal, setProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteProjectTarget, setDeleteProjectTarget] = useState<Project | null>(null);
  const [viewProjectTarget, setViewProjectTarget] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectForm>({
    slug: "",
    title: "",
    client: "",
    category: "Graphic Designing",
    year: new Date().getFullYear().toString(),
    summary: "",
    brief: "",
    role: "",
    deliverables: "",
    description: "",
    technologies: "",
    features: "",
    live_url: "",
    github_url: "",
    cover: "",
    coverPublicId: "",
  });

  /* ── Testimonials from API ── */
  const { testimonials: testimonialsList, loading: testimonialsLoading, addTestimonial, updateTestimonial, deleteTestimonial } = useTestimonials();
  const [testimonialModal, setTestimonialModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [deleteTestimonialTarget, setDeleteTestimonialTarget] = useState<Testimonial | null>(null);
  const [viewTestimonialTarget, setViewTestimonialTarget] = useState<Testimonial | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<TestimonialForm>({
    quote: "",
    name: "",
    role: "",
    avatar: "",
    avatarPublicId: "",
  });

  /* ── Helpers ── */
  function resetServiceForm() {
    setServiceForm({ title: "", description: "", icon: "Star" });
    setEditingService(null);
  }
  function resetProjectForm() {
    setProjectForm({
      slug: "",
      title: "",
      client: "",
      category: "Graphic Designing",
      year: new Date().getFullYear().toString(),
      summary: "",
      brief: "",
      role: "",
      deliverables: "",
      description: "",
      technologies: "",
      features: "",
      live_url: "",
      github_url: "",
      cover: "",
      coverPublicId: "",
    });
    setEditingProject(null);
  }
  function resetTestimonialForm() {
    setTestimonialForm({ quote: "", name: "", role: "", avatar: "", avatarPublicId: "" });
    setEditingTestimonial(null);
  }

  /* ── Image upload helpers ── */
  async function handleImageUpload(file: File, folder: string): Promise<{ url: string; publicId?: string } | null> {
    try {
      const url = await uploadImage(file, folder);
      return { url };
    } catch {
      addToast("Failed to upload image");
      return null;
    }
  }

  function parseJsonArray(input: string): string[] {
    if (!input.trim()) return [];
    try {
      const parsed = JSON.parse(input);
      if (Array.isArray(parsed)) return parsed.filter((s): s is string => typeof s === "string");
      return [];
    } catch {
      return input.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }

  /* ── Service CRUD ── */
  function openAddService() {
    resetServiceForm();
    setServiceModal(true);
  }
  function openEditService(service: Service) {
    setServiceForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
    });
    setEditingService(service);
    setServiceModal(true);
  }
  async function saveService() {
    try {
      if (editingService) {
        await updateService(editingService.id, {
          icon: serviceForm.icon || "Star",
          title: serviceForm.title,
          description: serviceForm.description,
        });
        addToast("Service updated successfully");
      } else {
        await addService({
          icon: serviceForm.icon || "Star",
          title: serviceForm.title,
          description: serviceForm.description,
        });
        addToast("Service added successfully");
      }
      setServiceModal(false);
      resetServiceForm();
    } catch {
      addToast("Failed to save service");
    }
  }

  /* ── Project CRUD ── */
  function openAddProject() {
    resetProjectForm();
    setProjectModal(true);
  }
  function openEditProject(project: Project) {
    setProjectForm({
      slug: project.slug,
      title: project.title,
      client: project.client,
      category: project.category,
      year: project.year,
      summary: project.summary,
      brief: project.brief,
      role: project.role,
      deliverables: Array.isArray(project.deliverables) ? project.deliverables.join(", ") : "",
      description: project.description || "",
      technologies: Array.isArray(project.technologies) ? project.technologies.join(", ") : "",
      features: Array.isArray(project.features) ? project.features.join(", ") : "",
      live_url: project.live_url || "",
      github_url: project.github_url || "",
      cover: project.cover,
      coverPublicId: "",
    });
    setEditingProject(project);
    setProjectModal(true);
  }
  async function saveProject() {
    try {
      const projectData = {
        slug: projectForm.slug || projectForm.title.toLowerCase().replace(/\s+/g, "-"),
        title: projectForm.title,
        client: projectForm.client,
        category: projectForm.category,
        year: projectForm.year,
        cover: projectForm.cover,
        summary: projectForm.summary,
        brief: projectForm.brief,
        role: projectForm.role,
        deliverables: parseJsonArray(projectForm.deliverables),
        description: projectForm.description,
        technologies: parseJsonArray(projectForm.technologies),
        features: parseJsonArray(projectForm.features),
        live_url: projectForm.live_url || null,
        github_url: projectForm.github_url || null,
      };

      if (editingProject) {
        await updateProject(editingProject.id, projectData);
        addToast("Project updated successfully");
      } else {
        await addProject(projectData);
        addToast("Project added successfully");
      }
      setProjectModal(false);
      resetProjectForm();
    } catch {
      addToast("Failed to save project");
    }
  }

  /* ── Testimonial CRUD ── */
  function openAddTestimonial() {
    resetTestimonialForm();
    setTestimonialModal(true);
  }
  function openEditTestimonial(testimonial: Testimonial) {
    setTestimonialForm({ quote: testimonial.quote, name: testimonial.name, role: testimonial.role, avatar: testimonial.avatar ?? "", avatarPublicId: "" });
    setEditingTestimonial(testimonial);
    setTestimonialModal(true);
  }
  async function saveTestimonial() {
    try {
      if (editingTestimonial) {
        await updateTestimonial(editingTestimonial.id, {
          quote: testimonialForm.quote,
          name: testimonialForm.name,
          role: testimonialForm.role,
          avatar: testimonialForm.avatar || undefined,
        });
        addToast("Testimonial updated successfully");
      } else {
        await addTestimonial({
          quote: testimonialForm.quote,
          name: testimonialForm.name,
          role: testimonialForm.role,
          avatar: testimonialForm.avatar || undefined,
        });
        addToast("Testimonial added successfully");
      }
      setTestimonialModal(false);
      resetTestimonialForm();
    } catch {
      addToast("Failed to save testimonial");
    }
  }

  /* ── Sidebar component ── */
  function Sidebar({ collapsed }: { collapsed?: boolean }) {
    return (
      <aside className="flex h-full flex-col bg-surface/80">
        <div
          className={`border-b border-border/60 ${collapsed ? "flex justify-center py-4" : "flex items-center gap-3 px-5 py-5"}`}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <User className="h-4 w-4" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight">Studio Admin</p>
              <p className="truncate text-[11px] text-muted-foreground">Shumaila Parveen</p>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              title={collapsed ? item.label : undefined}
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={`group relative flex w-full items-center gap-3 rounded-sm px-3.5 py-2.5 text-sm font-medium transition-all ${
                collapsed ? "justify-center" : ""
              } ${
                tab === item.id
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              <span
                className={`transition-colors ${tab === item.id ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}
              >
                {item.icon}
              </span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="border-t border-border/60 p-3">
          <button
            type="button"
            title={collapsed ? "Log out" : undefined}
            onClick={() => {
              clearAdminStorage();
              router.navigate({ to: "/login" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive ${collapsed ? "justify-center" : ""}`}
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Log out</span>}
          </button>
        </div>
      </aside>
    );
  }

  /* ── Page content ── */
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div
        className={`hidden shrink-0 transition-all duration-300 md:block ${sidebarCollapsed ? "w-[60px]" : "w-[240px]"}`}
      >
        <Sidebar collapsed={sidebarCollapsed} />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[260px]">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="relative flex items-center gap-4 border-b border-border/60 bg-background/70 px-4 py-5 backdrop-blur-xl sm:px-6">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border-strong text-muted-foreground transition-all hover:border-primary hover:bg-primary/10 hover:text-primary md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:grid h-8 w-8 place-items-center rounded-lg border border-border-strong text-muted-foreground transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full border-2 border-primary/40 bg-primary/10 text-primary shadow-sm shadow-primary/10 transition-all hover:border-primary hover:shadow-md hover:shadow-primary/20">
              <User className="h-4 w-4" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-4 py-8 sm:px-6 lg:py-10">
            {tab === "services" && <ServicesTab />}
            {tab === "projects" && <ProjectsTab />}
            {tab === "testimonials" && <TestimonialsTab />}
            {tab === "settings" && <SettingsTab />}
          </div>
        </main>
      </div>

      {/* ── Service Modals ── */}
      <SidePanel
        open={serviceModal}
        onClose={() => {
          setServiceModal(false);
          resetServiceForm();
        }}
        title={editingService !== null ? "Edit Service" : "Add Service"}
        footer={
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setServiceModal(false);
                resetServiceForm();
              }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveService}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30"
            >
              Save
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <FormField label="Service name" required>
            <Input
              value={serviceForm.title}
              onChange={(v) => setServiceForm({ ...serviceForm, title: v })}
              placeholder="e.g. Brand Identity"
            />
          </FormField>
          <FormField label="Description" required>
            <Input
              value={serviceForm.description}
              onChange={(v) => setServiceForm({ ...serviceForm, description: v })}
              placeholder="Describe the service"
              rows={3}
            />
          </FormField>
          <FormField label="Icon name (Lucide)">
            <Input
              value={serviceForm.icon}
              onChange={(v) => setServiceForm({ ...serviceForm, icon: v })}
              placeholder="e.g. PenTool"
            />
          </FormField>
        </div>
      </SidePanel>

      <ConfirmDialog
        open={deleteServiceTarget !== null}
        onClose={() => setDeleteServiceTarget(null)}
        onConfirm={async () => {
          if (deleteServiceTarget) {
            try {
              await deleteService(deleteServiceTarget.id);
              addToast("Service deleted");
            } catch {
              addToast("Failed to delete service");
            }
          }
        }}
        title="Delete service"
        message="Are you sure you want to delete this service? This action cannot be undone."
      />

      {/* ── Project Modals ── */}
      <SidePanel
        open={projectModal}
        onClose={() => {
          setProjectModal(false);
          resetProjectForm();
        }}
        title={editingProject !== null ? "Edit Project" : "Add Project"}
        footer={
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setProjectModal(false);
                resetProjectForm();
              }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveProject}
              disabled={uploadLoading}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50"
            >
              {uploadLoading ? <Loader2 className="h-4 w-4 animate-spin inline" /> : "Save"}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <FormField label="Cover Image">
            <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border-strong bg-background/50 px-4 py-6 text-center transition-all hover:border-primary hover:bg-primary/5">
              {projectForm.cover ? (
                <img
                  src={projectForm.cover}
                  alt="Preview"
                  className="h-28 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-muted-foreground">
                  <ImageIcon className="h-8 w-8" />
                  <span className="text-xs">Click to upload cover image</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const result = await handleImageUpload(file, "portfolio/covers");
                  if (result) {
                    setProjectForm({ ...projectForm, cover: result.url, coverPublicId: result.publicId || "" });
                  }
                }}
              />
            </label>
            {uploadLoading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
              </div>
            )}
          </FormField>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Project title" required>
              <Input
                value={projectForm.title}
                onChange={(v) => setProjectForm({ ...projectForm, title: v, slug: v.toLowerCase().replace(/\s+/g, "-") })}
                placeholder="e.g. Coastal List"
              />
            </FormField>
            <FormField label="Client" required>
              <Input
                value={projectForm.client}
                onChange={(v) => setProjectForm({ ...projectForm, client: v })}
                placeholder="e.g. Coastal List Realty"
              />
            </FormField>
          </div>
          <FormField label="Slug" required>
            <Input
              value={projectForm.slug}
              onChange={(v) => setProjectForm({ ...projectForm, slug: v })}
              placeholder="auto-generated-from-title"
            />
          </FormField>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Category" required>
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary/40"
              >
                {servicesList.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Year" required>
              <Input
                value={projectForm.year}
                onChange={(v) => setProjectForm({ ...projectForm, year: v })}
                placeholder="e.g. 2025"
              />
            </FormField>
          </div>
          <FormField label="Role">
            <Input
              value={projectForm.role}
              onChange={(v) => setProjectForm({ ...projectForm, role: v })}
              placeholder="e.g. Identity Design, Art Direction"
            />
          </FormField>
          <FormField label="Summary" required>
            <Input
              value={projectForm.summary}
              onChange={(v) => setProjectForm({ ...projectForm, summary: v })}
              placeholder="Brief project summary"
              rows={2}
            />
          </FormField>
          <FormField label="Brief">
            <Input
              value={projectForm.brief}
              onChange={(v) => setProjectForm({ ...projectForm, brief: v })}
              placeholder="Detailed project brief"
              rows={3}
            />
          </FormField>
          <FormField label="Description">
            <Input
              value={projectForm.description}
              onChange={(v) => setProjectForm({ ...projectForm, description: v })}
              placeholder="Full project description"
              rows={3}
            />
          </FormField>
          <FormField label="Deliverables (comma separated)">
            <Input
              value={projectForm.deliverables}
              onChange={(v) => setProjectForm({ ...projectForm, deliverables: v })}
              placeholder="Logo, Stationery, Signage"
            />
          </FormField>
          <FormField label="Technologies (comma separated)">
            <Input
              value={projectForm.technologies}
              onChange={(v) => setProjectForm({ ...projectForm, technologies: v })}
              placeholder="Figma, React, Next.js"
            />
          </FormField>
          <FormField label="Features (comma separated)">
            <Input
              value={projectForm.features}
              onChange={(v) => setProjectForm({ ...projectForm, features: v })}
              placeholder="Feature 1, Feature 2"
            />
          </FormField>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Live URL">
              <Input
                value={projectForm.live_url}
                onChange={(v) => setProjectForm({ ...projectForm, live_url: v })}
                placeholder="https://example.com"
              />
            </FormField>
            <FormField label="GitHub URL">
              <Input
                value={projectForm.github_url}
                onChange={(v) => setProjectForm({ ...projectForm, github_url: v })}
                placeholder="https://github.com/..."
              />
            </FormField>
          </div>
        </div>
      </SidePanel>

      <ConfirmDialog
        open={deleteProjectTarget !== null}
        onClose={() => setDeleteProjectTarget(null)}
        onConfirm={async () => {
          if (deleteProjectTarget) {
            try {
              await deleteProject(deleteProjectTarget.id);
              addToast("Project deleted");
            } catch {
              addToast("Failed to delete project");
            }
          }
        }}
        title="Delete project"
        message="Are you sure you want to delete this project? This action cannot be undone."
      />

      {/* ── Testimonial Modals ── */}
      <SidePanel
        open={testimonialModal}
        onClose={() => {
          setTestimonialModal(false);
          resetTestimonialForm();
        }}
        title={editingTestimonial !== null ? "Edit Testimonial" : "Add Testimonial"}
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                setTestimonialModal(false);
                resetTestimonialForm();
              }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveTestimonial}
              disabled={uploadLoading}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50"
            >
              {uploadLoading ? <Loader2 className="h-4 w-4 animate-spin inline" /> : "Save"}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Avatar (optional)">
            <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border-strong bg-background/50 px-4 py-6 text-center transition-all hover:border-primary hover:bg-primary/5">
              {testimonialForm.avatar ? (
                <img
                  src={testimonialForm.avatar}
                  alt="Preview"
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-muted-foreground">
                  <ImageIcon className="h-8 w-8" />
                  <span className="text-xs">Click to upload avatar</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const result = await handleImageUpload(file, "portfolio/avatars");
                  if (result) {
                    setTestimonialForm({ ...testimonialForm, avatar: result.url, avatarPublicId: result.publicId || "" });
                  }
                }}
              />
            </label>
            {uploadLoading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
              </div>
            )}
          </FormField>
          <FormField label="Client name" required>
            <Input
              value={testimonialForm.name}
              onChange={(v) => setTestimonialForm({ ...testimonialForm, name: v })}
              placeholder="e.g. Priya Menon"
            />
          </FormField>
          <FormField label="Role / Company" required>
            <Input
              value={testimonialForm.role}
              onChange={(v) => setTestimonialForm({ ...testimonialForm, role: v })}
              placeholder="e.g. Founder, Coastal List"
            />
          </FormField>
          <FormField label="Testimonial" required>
            <Input
              value={testimonialForm.quote}
              onChange={(v) => setTestimonialForm({ ...testimonialForm, quote: v })}
              placeholder="Write the testimonial quote"
              rows={4}
            />
          </FormField>
        </div>
      </SidePanel>

      <ConfirmDialog
        open={deleteTestimonialTarget !== null}
        onClose={() => setDeleteTestimonialTarget(null)}
        onConfirm={async () => {
          if (deleteTestimonialTarget) {
            try {
              await deleteTestimonial(deleteTestimonialTarget.id);
              addToast("Testimonial deleted");
            } catch {
              addToast("Failed to delete testimonial");
            }
          }
        }}
        title="Delete testimonial"
        message="Are you sure you want to delete this testimonial? This action cannot be undone."
      />

      {/* ── View Panels ── */}
      <SidePanel
        open={viewServiceTarget !== null}
        onClose={() => setViewServiceTarget(null)}
        title="View Service"
      >
        {viewServiceTarget && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Service Name
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight">
                {viewServiceTarget.title}
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Description
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {viewServiceTarget.description}
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Icon
              </p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                {viewServiceTarget.icon}
              </div>
            </div>
          </div>
        )}
      </SidePanel>

      <SidePanel
        open={viewProjectTarget !== null}
        onClose={() => setViewProjectTarget(null)}
        title="View Project"
      >
        {viewProjectTarget && (
          <div className="space-y-4">
            {viewProjectTarget.cover && (
              <div className="overflow-hidden rounded-2xl border border-border/60">
                <img
                  src={viewProjectTarget.cover}
                  alt={viewProjectTarget.title}
                  className="h-48 w-full object-cover"
                />
              </div>
            )}
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Project Title
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight">
                {viewProjectTarget.title}
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Client
              </p>
              <p className="mt-2 text-sm font-medium">{viewProjectTarget.client}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Category
                </p>
                <div className="mt-2 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {viewProjectTarget.category}
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Year
                </p>
                <p className="mt-2 text-sm font-medium">{viewProjectTarget.year}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Summary
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {viewProjectTarget.summary}
              </p>
            </div>
            {viewProjectTarget.live_url && (
              <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Live URL
                </p>
                <a
                  href={viewProjectTarget.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                >
                  {viewProjectTarget.live_url}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>
        )}
      </SidePanel>

      <SidePanel
        open={viewTestimonialTarget !== null}
        onClose={() => setViewTestimonialTarget(null)}
        title="View Testimonial"
      >
        {viewTestimonialTarget && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Client Name
              </p>
              <div className="mt-2 flex items-center gap-3">
                {viewTestimonialTarget.avatar ? (
                  <img
                    src={viewTestimonialTarget.avatar}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {viewTestimonialTarget.name.charAt(0)}
                  </span>
                )}
                <div>
                  <p className="font-semibold tracking-tight">
                    {viewTestimonialTarget.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {viewTestimonialTarget.role}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Testimonial
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{viewTestimonialTarget.quote}&rdquo;
              </p>
            </div>
          </div>
        )}
      </SidePanel>

      {/* ── Toast notifications ── */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl bg-foreground px-4 py-3 text-sm font-medium text-background shadow-2xl"
          >
            <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
            <span>{t.message}</span>
            <button
              type="button"
              onClick={() => removeToast(t.id)}
              className="ml-1 shrink-0 rounded p-0.5 transition-opacity hover:opacity-70"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  /* ─── Tabs ─── */

  function ServicesTab() {
    const columns: Column<Service>[] = [
      {
        key: "id",
        header: "#",
        render: (item) => {
          const index = servicesList.findIndex((s) => s.id === item.id);
          return <span className="text-muted-foreground">{index + 1}</span>;
        },
      },
      { key: "title", header: "Service" },
      {
        key: "description",
        header: "Description",
        className: "max-w-md truncate",
        mobileHidden: true,
      },
    ];

    return (
      <div className="space-y-6">
        <PageHeader
          title="Services"
          description="Manage your service offerings."
          action={
            <button
              type="button"
              onClick={openAddService}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
            >
              <Plus className="h-4 w-4" /> Add Service
            </button>
          }
        />
        {servicesLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={servicesList}
            onView={(item) => setViewServiceTarget(item)}
            onEdit={(item) => openEditService(item)}
            onDelete={(item) => setDeleteServiceTarget(item)}
            hideQuickDelete
            emptyMessage="No services yet. Add your first service above."
          />
        )}
      </div>
    );
  }

  function ProjectsTab() {
    const [page, setPage] = useState(1);
    const perPageMobile = 20;
    const perPageDesktop = 15;

    const totalPages = Math.max(
      1,
      Math.ceil(projectsList.length / perPageMobile),
      Math.ceil(projectsList.length / perPageDesktop),
    );

    const safePage = Math.min(page, totalPages);
    if (safePage !== page) setPage(safePage);

    const columns: Column<Project>[] = [
      {
        key: "id",
        header: "#",
        render: (item) => {
          const index = projectsList.findIndex((p) => p.id === item.id);
          return <span className="text-muted-foreground">{index + 1}</span>;
        },
      },
      { key: "title", header: "Project" },
      { key: "client", header: "Client", mobileHidden: true },
      { key: "summary", header: "Summary", className: "max-w-xs truncate", mobileHidden: true },
    ];

    function getPageNumbers() {
      const pages: (number | "...")[] = [];
      if (totalPages <= 5) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        if (safePage > 3) pages.push("...");
        const start = Math.max(2, safePage - 1);
        const end = Math.min(totalPages - 1, safePage + 1);
        for (let i = start; i <= end; i++) pages.push(i);
        if (safePage < totalPages - 2) pages.push("...");
        pages.push(totalPages);
      }
      return pages;
    }

    return (
      <div className="space-y-6">
        <PageHeader
          title="Projects"
          description="Manage your portfolio projects."
          action={
            <button
              type="button"
              onClick={openAddProject}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
            >
              <Plus className="h-4 w-4" /> Add Project
            </button>
          }
        />

        {projectsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block">
              <DataTable
                columns={columns}
                data={projectsList
                  .slice((safePage - 1) * perPageDesktop, safePage * perPageDesktop)}
                onView={(item) => setViewProjectTarget(item)}
                onEdit={(item) => openEditProject(item)}
                onDelete={(item) => setDeleteProjectTarget(item)}
                hideQuickDelete
                emptyMessage="No projects yet. Add your first project above."
              />
            </div>

            {/* Mobile table */}
            <div className="md:hidden">
              <DataTable
                columns={columns}
                data={projectsList
                  .slice((safePage - 1) * perPageMobile, safePage * perPageMobile)}
                onView={(item) => setViewProjectTarget(item)}
                onEdit={(item) => openEditProject(item)}
                onDelete={(item) => setDeleteProjectTarget(item)}
                hideQuickDelete
                emptyMessage="No projects yet. Add your first project above."
              />
            </div>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1.5 pt-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border-strong text-muted-foreground transition-all hover:border-primary hover:bg-primary/10 hover:text-primary disabled:opacity-30 disabled:hover:border-border-strong disabled:hover:bg-transparent disabled:hover:text-muted-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {getPageNumbers().map((p, i) =>
              p === "..." ? (
                <span key={`dots-${i}`} className="px-1 text-sm text-muted-foreground">
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`grid h-9 w-9 place-items-center rounded-lg border text-sm font-medium transition-all ${
                    safePage === p
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong text-muted-foreground hover:border-primary hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {p}
                </button>
              ),
            )}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border-strong text-muted-foreground transition-all hover:border-primary hover:bg-primary/10 hover:text-primary disabled:opacity-30 disabled:hover:border-border-strong disabled:hover:bg-transparent disabled:hover:text-muted-foreground"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  function TestimonialsTab() {
    const columns: Column<Testimonial>[] = [
      {
        key: "id",
        header: "#",
        render: (item) => {
          const index = testimonialsList.findIndex((t) => t.id === item.id);
          return <span className="text-muted-foreground">{index + 1}</span>;
        },
      },
      { key: "name", header: "Name" },
      { key: "role", header: "Role", mobileHidden: true },
      { key: "quote", header: "Testimonial", className: "max-w-md truncate", mobileHidden: true },
    ];

    return (
      <div className="space-y-6">
        <PageHeader
          title="Testimonials"
          description="Manage client testimonials."
          action={
            <button
              type="button"
              onClick={openAddTestimonial}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
            >
              <Plus className="h-4 w-4" /> Add Testimonial
            </button>
          }
        />
        {testimonialsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={testimonialsList}
            onView={(item) => setViewTestimonialTarget(item)}
            onEdit={(item) => openEditTestimonial(item)}
            onDelete={(item) => setDeleteTestimonialTarget(item)}
            hideQuickDelete
            emptyMessage="No testimonials yet."
          />
        )}
      </div>
    );
  }

  function SettingsTab() {
    const [heroImage, setHeroImage] = useState(designerData.portrait);
    const [heroPublicId, setHeroPublicId] = useState("");
    const [email, setEmail] = useState(designerData.email);
    const [socialLinks, setSocialLinks] = useState(designerData.socials.map((s) => ({ ...s })));
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    async function handleSave() {
      setSaving(true);
      try {
        await updateSettings({
          ...designerData,
          portrait: heroImage,
          email,
          whatsappNumber,
          socials: socialLinks,
        });
        setSaved(true);
        addToast("Settings saved successfully");
        setTimeout(() => setSaved(false), 2000);
      } catch {
        addToast("Failed to save settings");
      } finally {
        setSaving(false);
      }
    }

    return (
      <div className="space-y-8">
        <PageHeader
          title="Settings"
          description="Manage your contact information and social links."
        />

        {/* Hero Image */}
        <div className="rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:border-border/80 hover:bg-card/80">
          <h3 className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary">
              <ImageIcon className="h-3.5 w-3.5" />
            </div>
            Hero Section
          </h3>
          <div className="mt-5">
            <FormField label="Portrait Image">
              <div className="relative">
                <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border-strong bg-background/50 px-4 py-6 text-center transition-all hover:border-primary hover:bg-primary/5">
                  {heroImage ? (
                    <img
                      src={heroImage}
                      alt="Hero preview"
                      className="h-40 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-muted-foreground">
                      <ImageIcon className="h-8 w-8" />
                      <span className="text-xs">Click to upload hero image</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const result = await handleImageUpload(file, "portfolio/hero");
                      if (result) {
                        setHeroImage(result.url);
                        setHeroPublicId(result.publicId || "");
                      }
                    }}
                  />
                </label>
                {heroImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setHeroImage("");
                      setHeroPublicId("");
                      addToast("Hero image removed");
                    }}
                    className="absolute top-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-destructive/90 text-destructive-foreground shadow-lg transition-all hover:bg-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              {uploadLoading && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                  <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
                </div>
              )}
            </FormField>
          </div>
        </div>

        {/* Contact */}
        <div className="rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:border-border/80 hover:bg-card/80">
          <h3 className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary">
              <Mail className="h-3.5 w-3.5" />
            </div>
            Contact Details
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <FormField label="Email">
              <Input value={email} onChange={setEmail} placeholder="hello@studio.com" />
            </FormField>
            <FormField label="WhatsApp Number">
              <Input
                value={whatsappNumber}
                onChange={(val) => setWhatsappNumber(val)}
                placeholder="+923001234567"
              />
            </FormField>
          </div>
        </div>

        {/* Social Links */}
        <div className="rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:border-border/80 hover:bg-card/80">
          <h3 className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary">
              <Hash className="h-3.5 w-3.5" />
            </div>
            Social Links
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {socialLinks.map((s, i) => (
              <FormField key={s.label} label={s.label}>
                <Input
                  value={s.href}
                  onChange={(val) => {
                    const next = [...socialLinks];
                    next[i] = { ...next[i], href: val };
                    setSocialLinks(next);
                  }}
                  placeholder={`https://${s.label.toLowerCase()}.com/...`}
                />
              </FormField>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30 sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? "Saved!" : "Save settings"}
          </button>
        </div>
      </div>
    );
  }
}

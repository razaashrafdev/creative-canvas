import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  MessageSquare,
  Settings,
  Menu,
  LogOut,
  Plus,
  Layers,
  Users,
  Star,
  Image,
  Globe,
  Mail,
  Hash,
  FileText,
  Monitor,
} from "lucide-react";
import { Modal } from "@/components/admin/Modal";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { SummaryCard } from "@/components/admin/SummaryCard";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { FormField, Input } from "@/components/admin/FormField";
import {
  services,
  projects,
  testimonials,
  designer,
  type Project,
} from "@/content/portfolio";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

/* ─── Tab type ─── */
type Tab = "overview" | "services" | "projects" | "testimonials" | "settings";

/* ─── Sidebar items ─── */
const nav: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: "services", label: "Services", icon: <Layers className="h-4 w-4" /> },
  { id: "projects", label: "Projects", icon: <Briefcase className="h-4 w-4" /> },
  { id: "testimonials", label: "Testimonials", icon: <MessageSquare className="h-4 w-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

/* ─── Mock state for CRUD modals ─── */
type ServiceForm = { title: string; description: string; icon: string };
type ProjectForm = { title: string; client: string; category: string; year: string; summary: string };
type TestimonialForm = { quote: string; name: string; role: string };

function AdminPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ── Service state ── */
  const [servicesList, setServicesList] = useState([...services]);
  const [serviceModal, setServiceModal] = useState(false);
  const [editingService, setEditingService] = useState<number | null>(null);
  const [deleteServiceTarget, setDeleteServiceTarget] = useState<number | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceForm>({ title: "", description: "", icon: "Star" });

  /* ── Project state ── */
  const [projectsList, setProjectsList] = useState([...projects]);
  const [projectModal, setProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<number | null>(null);
  const [deleteProjectTarget, setDeleteProjectTarget] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectForm>({
    title: "", client: "", category: "Branding", year: "2025", summary: "",
  });

  /* ── Testimonial state ── */
  const [testimonialsList, setTestimonialsList] = useState([...testimonials]);
  const [testimonialModal, setTestimonialModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<number | null>(null);
  const [deleteTestimonialTarget, setDeleteTestimonialTarget] = useState<number | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<TestimonialForm>({
    quote: "", name: "", role: "",
  });

  /* ── Helpers ── */
  function resetServiceForm() {
    setServiceForm({ title: "", description: "", icon: "Star" });
    setEditingService(null);
  }
  function resetProjectForm() {
    setProjectForm({ title: "", client: "", category: "Branding", year: "2025", summary: "" });
    setEditingProject(null);
  }
  function resetTestimonialForm() {
    setTestimonialForm({ quote: "", name: "", role: "" });
    setEditingTestimonial(null);
  }

  function openAddService() { resetServiceForm(); setServiceModal(true); }
  function openEditService(i: number) {
    setServiceForm({ title: servicesList[i].title, description: servicesList[i].description, icon: servicesList[i].icon });
    setEditingService(i);
    setServiceModal(true);
  }
  function saveService() {
    if (editingService !== null) {
      const next = [...servicesList];
      next[editingService] = { ...next[editingService], ...serviceForm };
      setServicesList(next);
    } else {
      setServicesList([...servicesList, { ...serviceForm, icon: serviceForm.icon || "Star" }]);
    }
    setServiceModal(false);
    resetServiceForm();
  }

  function openAddProject() { resetProjectForm(); setProjectModal(true); }
  function openEditProject(i: number) {
    const p = projectsList[i];
    setProjectForm({ title: p.title, client: p.client, category: p.category, year: p.year, summary: p.summary });
    setEditingProject(i);
    setProjectModal(true);
  }
  function saveProject() {
    const base = {
      slug: projectForm.title.toLowerCase().replace(/\s+/g, "-"),
      cover: projectsList[0]?.cover ?? "",
      brief: "",
      role: "",
      deliverables: [],
    };
    if (editingProject !== null) {
      const next = [...projectsList];
      next[editingProject] = { ...next[editingProject], ...projectForm };
      setProjectsList(next);
    } else {
      setProjectsList([...projectsList, { ...base, ...projectForm } as Project]);
    }
    setProjectModal(false);
    resetProjectForm();
  }

  function openAddTestimonial() { resetTestimonialForm(); setTestimonialModal(true); }
  function openEditTestimonial(i: number) {
    const t = testimonialsList[i];
    setTestimonialForm({ quote: t.quote, name: t.name, role: t.role });
    setEditingTestimonial(i);
    setTestimonialModal(true);
  }
  function saveTestimonial() {
    const avatar = testimonialsList[0]?.avatar ?? "";
    if (editingTestimonial !== null) {
      const next = [...testimonialsList];
      next[editingTestimonial] = { ...next[editingTestimonial], ...testimonialForm };
      setTestimonialsList(next);
    } else {
      setTestimonialsList([...testimonialsList, { ...testimonialForm, avatar }]);
    }
    setTestimonialModal(false);
    resetTestimonialForm();
  }

  /* ── Sidebar component ── */
  function Sidebar() {
    return (
      <aside className="flex h-full flex-col border-r border-border/60 bg-surface/80">
        <div className="flex items-center gap-3 border-b border-border/60 px-5 py-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">S</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight">Studio Admin</p>
            <p className="truncate text-[11px] text-muted-foreground">Shumaila Parveen</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { setTab(item.id); setSidebarOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                tab === item.id
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-border/60 p-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <Monitor className="h-4 w-4" />
            <span>View site</span>
          </a>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    );
  }

  /* ── Page content ── */
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden w-[240px] shrink-0 md:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[260px]">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center gap-4 border-b border-border/60 bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setSidebarOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border-strong text-foreground md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex-1">
            <h2 className="text-base font-semibold tracking-tight">
              {nav.find((n) => n.id === tab)?.label ?? "Dashboard"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-primary/40 text-xs font-semibold uppercase text-primary">
              {designer.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
            {tab === "overview" && <OverviewTab />}
            {tab === "services" && <ServicesTab />}
            {tab === "projects" && <ProjectsTab />}
            {tab === "testimonials" && <TestimonialsTab />}
            {tab === "settings" && <SettingsTab />}
          </div>
        </main>
      </div>

      {/* ── Modals ── */}
      <Modal
        open={serviceModal}
        onClose={() => { setServiceModal(false); resetServiceForm(); }}
        title={editingService !== null ? "Edit Service" : "Add Service"}
        footer={
          <>
            <button type="button" onClick={() => { setServiceModal(false); resetServiceForm(); }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground">Cancel</button>
            <button type="button" onClick={saveService}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">Save</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Service name" required>
            <Input value={serviceForm.title} onChange={(v) => setServiceForm({ ...serviceForm, title: v })} placeholder="e.g. Brand Identity" />
          </FormField>
          <FormField label="Description" required>
            <Input value={serviceForm.description} onChange={(v) => setServiceForm({ ...serviceForm, description: v })} placeholder="Describe the service" rows={3} />
          </FormField>
          <FormField label="Icon name (Lucide)">
            <Input value={serviceForm.icon} onChange={(v) => setServiceForm({ ...serviceForm, icon: v })} placeholder="e.g. PenTool" />
          </FormField>
        </div>
      </Modal>

      <ConfirmDialog
        open={deleteServiceTarget !== null}
        onClose={() => setDeleteServiceTarget(null)}
        onConfirm={() => { if (deleteServiceTarget !== null) setServicesList(servicesList.filter((_, i) => i !== deleteServiceTarget)); }}
        title="Delete service"
        message="Are you sure you want to delete this service? This action cannot be undone."
      />

      <Modal
        open={projectModal}
        onClose={() => { setProjectModal(false); resetProjectForm(); }}
        title={editingProject !== null ? "Edit Project" : "Add Project"}
        footer={
          <>
            <button type="button" onClick={() => { setProjectModal(false); resetProjectForm(); }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground">Cancel</button>
            <button type="button" onClick={saveProject}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">Save</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Project title" required>
            <Input value={projectForm.title} onChange={(v) => setProjectForm({ ...projectForm, title: v })} placeholder="e.g. Coastal List" />
          </FormField>
          <FormField label="Client" required>
            <Input value={projectForm.client} onChange={(v) => setProjectForm({ ...projectForm, client: v })} placeholder="e.g. Coastal List Realty" />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category">
              <select value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary/40">
                <option>Branding</option><option>Editorial</option><option>Packaging</option><option>Web</option><option>Illustration</option><option>Motion</option>
              </select>
            </FormField>
            <FormField label="Year">
              <Input value={projectForm.year} onChange={(v) => setProjectForm({ ...projectForm, year: v })} placeholder="e.g. 2025" />
            </FormField>
          </div>
          <FormField label="Summary" required>
            <Input value={projectForm.summary} onChange={(v) => setProjectForm({ ...projectForm, summary: v })} placeholder="Brief project summary" rows={3} />
          </FormField>
        </div>
      </Modal>

      <ConfirmDialog
        open={deleteProjectTarget !== null}
        onClose={() => setDeleteProjectTarget(null)}
        onConfirm={() => { if (deleteProjectTarget !== null) setProjectsList(projectsList.filter((_, i) => i !== deleteProjectTarget)); }}
        title="Delete project"
        message="Are you sure you want to delete this project? This action cannot be undone."
      />

      <Modal
        open={testimonialModal}
        onClose={() => { setTestimonialModal(false); resetTestimonialForm(); }}
        title={editingTestimonial !== null ? "Edit Testimonial" : "Add Testimonial"}
        footer={
          <>
            <button type="button" onClick={() => { setTestimonialModal(false); resetTestimonialForm(); }}
              className="rounded-full border border-border-strong px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground">Cancel</button>
            <button type="button" onClick={saveTestimonial}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">Save</button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Client name" required>
            <Input value={testimonialForm.name} onChange={(v) => setTestimonialForm({ ...testimonialForm, name: v })} placeholder="e.g. Priya Menon" />
          </FormField>
          <FormField label="Role / Company" required>
            <Input value={testimonialForm.role} onChange={(v) => setTestimonialForm({ ...testimonialForm, role: v })} placeholder="e.g. Founder, Coastal List" />
          </FormField>
          <FormField label="Testimonial" required>
            <Input value={testimonialForm.quote} onChange={(v) => setTestimonialForm({ ...testimonialForm, quote: v })} placeholder="Write the testimonial quote" rows={4} />
          </FormField>
        </div>
      </Modal>

      <ConfirmDialog
        open={deleteTestimonialTarget !== null}
        onClose={() => setDeleteTestimonialTarget(null)}
        onConfirm={() => { if (deleteTestimonialTarget !== null) setTestimonialsList(testimonialsList.filter((_, i) => i !== deleteTestimonialTarget)); }}
        title="Delete testimonial"
        message="Are you sure you want to delete this testimonial? This action cannot be undone."
      />
    </div>
  );

  /* ─── Tabs ─── */

  function OverviewTab() {
    const totalClients = [...new Set(projectsList.map((p) => p.client))].length;
    const totalAwards = 14;

    const cards = [
      { icon: <Layers className="h-5 w-5" />, label: "Total Services", value: servicesList.length, trend: { label: "Active", positive: true } },
      { icon: <Briefcase className="h-5 w-5" />, label: "Total Projects", value: projectsList.length, trend: { label: "+2 this year", positive: true } },
      { icon: <Users className="h-5 w-5" />, label: "Unique Clients", value: totalClients, trend: { label: "Worldwide", positive: true } },
      { icon: <MessageSquare className="h-5 w-5" />, label: "Testimonials", value: testimonialsList.length, trend: { label: "5★", positive: true } },
      { icon: <Star className="h-5 w-5" />, label: "Awards", value: totalAwards, trend: { label: "TDC · D&AD", positive: true } },
      { icon: <Hash className="h-5 w-5" />, label: "Years in Practice", value: 9, trend: { label: "Since 2016", positive: true } },
    ];

    return (
      <div className="space-y-8">
        <PageHeader title="Dashboard" description="An overview of your studio at a glance." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <SummaryCard key={c.label} icon={c.icon} label={c.label} value={c.value} trend={c.trend} />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="text-sm font-semibold tracking-tight">Recent Projects</h3>
            <div className="mt-4 space-y-3">
              {projectsList.slice(0, 4).map((p) => (
                <div key={p.slug} className="flex items-center gap-3 rounded-xl border border-border/40 bg-background/40 px-4 py-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                    <img src={p.cover} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{p.client} · {p.year}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border-strong px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {p.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="text-sm font-semibold tracking-tight">Recent Testimonials</h3>
            <div className="mt-4 space-y-3">
              {testimonialsList.slice(0, 3).map((t) => (
                <div key={t.name} className="rounded-xl border border-border/40 bg-background/40 px-4 py-3">
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-2 text-xs font-medium">{t.name} · <span className="text-muted-foreground">{t.role}</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function ServicesTab() {
    const columns: Column<{ id: number; title: string; description: string; icon: string }>[] = [
      { key: "title", header: "Service" },
      { key: "description", header: "Description", className: "max-w-md truncate" },
    ];

    return (
      <div className="space-y-6">
        <PageHeader
          title="Services"
          description="Manage your service offerings."
          action={
            <button type="button" onClick={openAddService}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
              <Plus className="h-4 w-4" /> Add Service
            </button>
          }
        />
        <DataTable
          columns={columns}
          data={servicesList.map((s, i) => ({ ...s, id: i }))}
          onEdit={(item) => openEditService(item.id)}
          onDelete={(item) => setDeleteServiceTarget(item.id)}
          emptyMessage="No services yet. Add your first service above."
        />
      </div>
    );
  }

  function ProjectsTab() {
    const columns: Column<Project & { id: number }>[] = [
      { key: "title", header: "Project" },
      { key: "client", header: "Client" },
      { key: "category", header: "Category" },
      { key: "year", header: "Year" },
      { key: "summary", header: "Summary", className: "max-w-xs truncate" },
    ];

    return (
      <div className="space-y-6">
        <PageHeader
          title="Projects"
          description="Manage your portfolio projects."
          action={
            <button type="button" onClick={openAddProject}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
              <Plus className="h-4 w-4" /> Add Project
            </button>
          }
        />
        <DataTable
          columns={columns}
          data={projectsList.map((p, i) => ({ ...p, id: i }))}
          onEdit={(item) => openEditProject(item.id)}
          onDelete={(item) => setDeleteProjectTarget(item.id)}
          emptyMessage="No projects yet. Add your first project above."
        />
      </div>
    );
  }

  function TestimonialsTab() {
    const columns: Column<{ id: number; name: string; role: string; quote: string }>[] = [
      { key: "name", header: "Name" },
      { key: "role", header: "Role" },
      { key: "quote", header: "Testimonial", className: "max-w-md truncate" },
    ];

    return (
      <div className="space-y-6">
        <PageHeader
          title="Testimonials"
          description="Manage client testimonials."
          action={
            <button type="button" onClick={openAddTestimonial}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
              <Plus className="h-4 w-4" /> Add Testimonial
            </button>
          }
        />
        <DataTable
          columns={columns}
          data={testimonialsList.map((t, i) => ({ ...t, id: i }))}
          onEdit={(item) => openEditTestimonial(item.id)}
          onDelete={(item) => setDeleteTestimonialTarget(item.id)}
          emptyMessage="No testimonials yet."
        />
      </div>
    );
  }

  function SettingsTab() {
    return (
      <div className="space-y-8">
        <PageHeader title="Settings" description="Manage your website and studio settings." />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Website Info */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Globe className="h-4 w-4 text-primary" /> Website Information</h3>
            <div className="mt-5 space-y-4">
              <FormField label="Studio name">
                <Input value={designer.name} placeholder="Studio name" />
              </FormField>
              <FormField label="Tagline">
                <Input value={designer.tagline} placeholder="Tagline" />
              </FormField>
              <FormField label="Bio">
                <Input value={designer.bio} rows={3} />
              </FormField>
            </div>
          </div>

          {/* Contact */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Mail className="h-4 w-4 text-primary" /> Contact Details</h3>
            <div className="mt-5 space-y-4">
              <FormField label="Email">
                <Input value={designer.email} placeholder="hello@studio.com" />
              </FormField>
              <FormField label="Location">
                <Input value={designer.location} placeholder="City — Working worldwide" />
              </FormField>
            </div>
          </div>

          {/* Social Links */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Hash className="h-4 w-4 text-primary" /> Social Links</h3>
            <div className="mt-5 space-y-4">
              {designer.socials.map((s) => (
                <FormField key={s.label} label={s.label}>
                  <Input value={s.href} placeholder={`https://${s.label.toLowerCase()}.com/...`} />
                </FormField>
              ))}
            </div>
          </div>

          {/* Logo & Favicon */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Image className="h-4 w-4 text-primary" /> Logo & Favicon</h3>
            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-2 text-sm font-medium text-foreground">Logo</p>
                <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border-strong bg-background/40 px-5 py-6">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-border-strong bg-background text-lg font-bold text-primary">S</div>
                  <div>
                    <p className="text-sm font-medium">Upload logo</p>
                    <p className="text-xs text-muted-foreground">SVG, PNG, or JPG · Max 2MB</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-foreground">Favicon</p>
                <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border-strong bg-background/40 px-5 py-6">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border-strong bg-background text-xs font-bold text-primary">S</div>
                  <div>
                    <p className="text-sm font-medium">Upload favicon</p>
                    <p className="text-xs text-muted-foreground">ICO or PNG · 32×32px</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Theme */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><Monitor className="h-4 w-4 text-primary" /> Theme Settings</h3>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-border/40 bg-background/40 px-4 py-3">
                <div>
                  <p className="text-sm font-medium">Dark mode</p>
                  <p className="text-xs text-muted-foreground">Currently active</p>
                </div>
                <div className="h-6 w-11 rounded-full bg-primary/30 p-0.5">
                  <div className="h-5 w-5 rounded-full bg-primary shadow-sm" />
                </div>
              </div>
              <FormField label="Primary color">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg border border-border-strong" style={{ backgroundColor: "oklch(0.72 0.19 46)" }} />
                  <Input value="oklch(0.72 0.19 46)" placeholder="#FF7A00" />
                </div>
              </FormField>
            </div>
          </div>

          {/* SEO */}
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><FileText className="h-4 w-4 text-primary" /> SEO</h3>
            <div className="mt-5 space-y-4">
              <FormField label="Meta title">
                <Input value={`${designer.name} — ${designer.role}`} placeholder="Page title" />
              </FormField>
              <FormField label="Meta description">
                <Input value={designer.bio} rows={3} />
              </FormField>
              <FormField label="OG Image">
                <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border-strong bg-background/40 px-5 py-6">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border-strong bg-background text-primary">
                    <Image className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Upload OG image</p>
                    <p className="text-xs text-muted-foreground">1200×630px recommended</p>
                  </div>
                </div>
              </FormField>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="button"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
            Save settings
          </button>
        </div>
      </div>
    );
  }
}

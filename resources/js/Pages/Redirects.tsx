import React, { useState } from "react";
import { router } from "@inertiajs/react";
import { DashboardLayout } from "@/Layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowRightLeft, Plus, Search, Trash2 } from "lucide-react";

interface RedirectRecord {
    id: number;
    source_path: string;
    target_path: string | null;
    status_code: number;
    is_active: boolean;
    hits: number;
}

interface RedirectsProps {
    redirects: { data: RedirectRecord[]; total: number };
    filters: { search?: string };
}

export default function Redirects({ redirects, filters }: RedirectsProps) {
    const [search, setSearch] = useState(filters?.search || "");
    const [sourcePath, setSourcePath] = useState("");
    const [targetPath, setTargetPath] = useState("");
    const [statusCode, setStatusCode] = useState("301");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        router.post(
            "/admin/redirects",
            {
                source_path: sourcePath,
                target_path: statusCode === "410" ? null : targetPath,
                status_code: Number(statusCode),
                is_active: true,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSourcePath("");
                    setTargetPath("");
                    setStatusCode("301");
                    setProcessing(false);
                },
                onError: (errs: Record<string, string>) => {
                    setErrors(errs);
                    setProcessing(false);
                },
            },
        );
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <ArrowRightLeft className="h-6 w-6 text-primary" />
                        SEO Redirect Manager (301 / 302 / 410)
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage slug change 301 redirects and 410 Gone responses for discontinued pages.
                    </p>
                </div>

                <form
                    onSubmit={handleCreate}
                    className="bg-card border rounded-lg p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                    <div className="md:col-span-4 space-y-1">
                        <Label>Source Path *</Label>
                        <Input
                            value={sourcePath}
                            onChange={(e) => setSourcePath(e.target.value)}
                            placeholder="/product/old-slug"
                            required
                        />
                        {errors.source_path && (
                            <p className="text-xs text-red-500">{errors.source_path}</p>
                        )}
                    </div>

                    <div className="md:col-span-2 space-y-1">
                        <Label>Status</Label>
                        <Select value={statusCode} onValueChange={setStatusCode}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="301">301 Permanent</SelectItem>
                                <SelectItem value="302">302 Temporary</SelectItem>
                                <SelectItem value="410">410 Gone</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="md:col-span-4 space-y-1">
                        <Label>Target Path {statusCode === "410" ? "(Disabled for 410)" : "*"}</Label>
                        <Input
                            value={targetPath}
                            onChange={(e) => setTargetPath(e.target.value)}
                            placeholder="/product/new-slug"
                            disabled={statusCode === "410"}
                            required={statusCode !== "410"}
                        />
                        {errors.target_path && (
                            <p className="text-xs text-red-500">{errors.target_path}</p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <Button type="submit" disabled={processing} className="w-full">
                            <Plus className="h-4 w-4 mr-1" /> Add Rule
                        </Button>
                    </div>
                </form>

                <div className="flex gap-2 max-w-sm">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search source or target path..."
                    />
                    <Button
                        variant="outline"
                        onClick={() =>
                            router.get("/admin/redirects", { search }, { preserveState: true })
                        }
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                </div>

                <div className="bg-card border rounded-lg overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 border-b">
                            <tr>
                                <th className="p-3 font-semibold">Source Path</th>
                                <th className="p-3 font-semibold">Target Path</th>
                                <th className="p-3 font-semibold">Code</th>
                                <th className="p-3 font-semibold">Hits</th>
                                <th className="p-3 font-semibold">Active</th>
                                <th className="p-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {redirects.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-6 text-center text-muted-foreground">
                                        No redirects recorded yet.
                                    </td>
                                </tr>
                            ) : (
                                redirects.data.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0">
                                        <td className="p-3 font-mono text-xs">{item.source_path}</td>
                                        <td className="p-3 font-mono text-xs">
                                            {item.target_path || "— (410 Gone)"}
                                        </td>
                                        <td className="p-3 font-bold">{item.status_code}</td>
                                        <td className="p-3">{item.hits}</td>
                                        <td className="p-3">
                                            <Switch
                                                checked={item.is_active}
                                                onCheckedChange={() =>
                                                    router.patch(
                                                        `/admin/redirects/${item.id}/toggle`,
                                                        {},
                                                        { preserveScroll: true },
                                                    )
                                                }
                                            />
                                        </td>
                                        <td className="p-3 text-right">
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() =>
                                                    router.delete(`/admin/redirects/${item.id}`, {
                                                        preserveScroll: true,
                                                    })
                                                }
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}

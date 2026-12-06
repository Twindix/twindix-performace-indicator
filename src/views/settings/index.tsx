import { Calendar, Globe, Info, Minimize2, Moon, Sun } from "lucide-react";

import { Card, CardContent, CardTitle, Switch } from "@/atoms";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SettingRow } from "@/components";
import { PageHeader } from "@/layouts";
import { appConstants, DATE_FORMAT_OPTIONS, LANGUAGE_OPTIONS } from "@/constants";
import { t, useLanguage, useSettings, useTheme, useUserSettings } from "@/hooks";
import type { AppSettings } from "@/interfaces";
import { cn } from "@/utils";

const pillTrigger = "w-full sm:w-[130px] h-8 text-xs rounded-full bg-primary-lighter text-primary-medium border-none font-medium";

export const SettingsView = () => {
    const [settings] = useSettings();
    const { isDarkMode, onToggleTheme } = useTheme();
    const { language, setLanguage } = useLanguage();
    const { saveUserSettings } = useUserSettings();

    return (
        <div>
            <PageHeader title={t("Settings")} description={t("Manage your account preferences and platform settings")} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
                <Card>
                    <CardContent className="p-6">
                        <CardTitle icon={Sun} className="text-base mb-4">{t("Appearance")}</CardTitle>
                        <div className="space-y-4">
                            <SettingRow title={t("Dark Mode")} description={t("Switch between light and dark theme")}>
                                <Switch
                                    checked={isDarkMode}
                                    onCheckedChange={onToggleTheme}
                                    aria-label={t("Dark Mode")}
                                    thumbIcon={isDarkMode ? <Moon className="h-3.5 w-3.5 text-primary" /> : <Sun className="h-3.5 w-3.5 text-amber-500" />}
                                />
                            </SettingRow>
                            <SettingRow title={t("Compact View")} description={t("Reduce spacing in lists and tables")}>
                                <Switch
                                    checked={settings.compactView}
                                    onCheckedChange={(checked) => saveUserSettings({ compact_view: checked })}
                                    aria-label={t("Compact View")}
                                    thumbIcon={<Minimize2 className={cn("h-3.5 w-3.5", settings.compactView ? "text-primary" : "text-text-muted")} />}
                                />
                            </SettingRow>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <CardTitle icon={Globe} className="text-base mb-4">{t("Language & Date")}</CardTitle>
                        <div className="space-y-4">
                            <SettingRow title={t("Language")} description={t("Interface language")}>
                                <Select value={language} onValueChange={(v) => setLanguage(v as AppSettings["language"])}>
                                    <SelectTrigger className={pillTrigger}><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {LANGUAGE_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </SettingRow>
                            <SettingRow icon={Calendar} title={t("Date Format")} description={t("How dates are displayed")}>
                                <Select value={settings.dateFormat} onValueChange={(v) => saveUserSettings({ date_format: v })}>
                                    <SelectTrigger className={cn(pillTrigger, "sm:w-[140px]")}><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {DATE_FORMAT_OPTIONS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </SettingRow>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <CardTitle icon={Info} className="text-base mb-4">{t("About the App")}</CardTitle>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-text-dark">{t("Application")}</p>
                                <p className="text-sm text-text-secondary">{t("Twindix Performance Indicator")}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-text-dark">{t("Version")}</p>
                                <p className="text-sm text-text-secondary font-mono">{appConstants.version}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

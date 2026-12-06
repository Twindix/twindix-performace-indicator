import { Card, CardContent, CardHeader, Skeleton } from "@/atoms";

/* -------------------------------------------------------------------------- */
/*  Shared building blocks                                                     */
/* -------------------------------------------------------------------------- */

const StatCard = () => (
    <Card>
        <CardContent className="p-4 flex flex-col items-center gap-2">
            <Skeleton className="h-8 w-14" />
            <Skeleton className="h-3 w-20" />
        </CardContent>
    </Card>
);

/* -------------------------------------------------------------------------- */
/*  Profile                                                                    */
/* -------------------------------------------------------------------------- */

export const ProfileSkeleton = () => (
    <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="lg:col-span-1">
                <CardContent className="p-6 flex flex-col items-center gap-4">
                    <Skeleton className="h-20 w-20 rounded-full" />
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-40" />
                    <div className="w-full space-y-2 pt-2">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex items-center gap-2"><Skeleton className="h-4 w-4" /><Skeleton className="h-3 w-36" /></div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[...Array(4)].map((_, i) => <StatCard key={i} />)}
                </div>
                <Card>
                    <CardHeader><Skeleton className="h-5 w-36" /></CardHeader>
                    <CardContent className="flex justify-center">
                        <Skeleton className="h-36 w-36 rounded-full" />
                    </CardContent>
                </Card>
            </div>
        </div>
        <Card>
            <CardHeader><Skeleton className="h-5 w-28" /></CardHeader>
            <CardContent className="space-y-3">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-2">
                        <div className="flex items-center gap-3"><Skeleton className="h-5 w-14 rounded-full" /><Skeleton className="h-4 w-48" /></div>
                        <Skeleton className="h-5 w-20 rounded-full" />
                    </div>
                ))}
            </CardContent>
        </Card>
    </div>
);

/* -------------------------------------------------------------------------- */
/*  Sprints (grid of cards)                                                    */
/* -------------------------------------------------------------------------- */

export const SprintsSkeleton = () => (
    <div>
        <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-10 w-64 max-w-full" />
            <Skeleton className="h-9 w-32 rounded-md" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
                <Card key={i}>
                    <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-5 w-16 rounded-full" />
                        </div>
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-3/4" />
                        <div className="flex items-center gap-3 pt-2">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="h-3 w-20" />
                        </div>
                        <Skeleton className="h-2 w-full rounded-full" />
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/*  Projects (grid)                                                            */
/* -------------------------------------------------------------------------- */

export const ProjectsSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
            <Card key={i}>
                <CardContent className="p-5 space-y-3">
                    <div className="flex items-start gap-3">
                        <Skeleton className="h-10 w-10 rounded-lg" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-4 w-16 rounded-full" />
                        </div>
                    </div>
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="h-3 w-10" />
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
);

/* -------------------------------------------------------------------------- */
/*  Users                                                                      */
/* -------------------------------------------------------------------------- */

export const UsersSkeleton = () => (
    <div>
        <div className="flex flex-col gap-3">
            {[...Array(6)].map((_, i) => (
                <Card key={i}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-1/3" />
                            <Skeleton className="h-3 w-1/4" />
                        </div>
                        <Skeleton className="h-8 w-8 rounded-md" />
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/*  Dashboard                                                                  */
/* -------------------------------------------------------------------------- */

export const DashboardSkeleton = () => (
    <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader><Skeleton className="h-5 w-40" /></CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <Skeleton className="h-40 w-40 rounded-full" />
                    <Skeleton className="h-6 w-20" />
                </CardContent>
            </Card>
            <div className="lg:col-span-2 grid grid-cols-2 content-start gap-3">
                {[...Array(4)].map((_, i) => (
                    <Card key={i}>
                        <CardContent className="p-4 space-y-2">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-7 w-16" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/*  Tasks                                                                      */
/* -------------------------------------------------------------------------- */

export const TasksSkeleton = () => (
    <div>
        <div className="flex flex-col gap-2">
            {[...Array(6)].map((_, i) => (
                <Card key={i}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-3 w-1/3" />
                        </div>
                        <Skeleton className="h-7 w-7 rounded-full" />
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

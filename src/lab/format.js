export const formatMiB = value => !Number.isFinite(value) ? "—" : value >= 1024 ? `${value / 1024} GiB` : `${value} MiB`;
export const formatDuration = seconds => {
    if (!Number.isFinite(seconds) || seconds < 0) return "—";
    const s = Math.floor(seconds);
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return [h, m, s % 60].map(v => String(v).padStart(2, "0")).join(":");
};

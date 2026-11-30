export const SPEC = [
    {
        key: "basic",
        label: "Basic",
        cpu: 0.5,
        memoryMib: 512,
        pidsLimit: 64,
        enabled: true
    },
    {
        key: "standard",
        label: "Standard",
        cpu: 1.0,
        memoryMib: 1024,
        pidsLimit: 128,
        enabled: false
    },
    {
        key: "advanced",
        label: "Advanced",
        cpu: 2.0,
        memoryMib: 2048,
        pidsLimit: 256,
        enabled: false
    },
    {
        key: "premium",
        label: "Premium",
        cpu: 4.0,
        memoryMib: 4096,
        pidsLimit: 512,
        enabled: false
    }
];
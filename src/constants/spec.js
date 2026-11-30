export const SPEC = [
    {
        key: "basic",
        label: "Basic",
        cpu: 0.5,
        memoryMib: 128,
        pidsLimit: 64,
        diskMib: 1024,
        enabled: true
    },
    {
        key: "standard",
        label: "Standard",
        cpu: 0.5,
        memoryMib: 128,
        pidsLimit: 128,
        diskMib: 1024,
        enabled: true
    },
    {
        key: "advanced",
        label: "Advanced",
        cpu: 0.5,
        memoryMib: 256,
        pidsLimit: 256,
        diskMib: 2048,
        enabled: true
    },
    {
        key: "premium",
        label: "Premium",
        cpu: 1.0,
        memoryMib: 512,
        pidsLimit: 512,
        diskMib: 4096,
        enabled: false
    }
];
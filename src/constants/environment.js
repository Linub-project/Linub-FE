export const ENVIRONMENT = [
    {
        key: "ubuntu-basic",
        label: "Ubuntu",
        image: "linub-lab:base",
        distribution: "Ubuntu",
        version: "24.04",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: true
    },
    {
        key: "debian-basic",
        label: "Debian",
        image: "linub-lab:debian-basic",
        distribution: "Debian",
        version: "13",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    },
    {
        key: "rocky-basic",
        label: "Rocky Linux",
        image: "linub-lab:rocky-basic",
        distribution: "Rocky Linux",
        version: "9",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    },
    {
        key: "alma-basic",
        label: "AlmaLinux",
        image: "linub-lab:alma-basic",
        distribution: "AlmaLinux",
        version: "9",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    },
    {
        key: "fedora-basic",
        label: "Fedora",
        image: "linub-lab:fedora-basic",
        distribution: "Fedora",
        version: "44",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    },
    {
        key: "opensuse-basic",
        label: "openSUSE",
        image: "linub-lab:opensuse-basic",
        distribution: "openSUSE",
        version: "Tumbleweed",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    },
    {
        key: "alpine-basic",
        label: "Alpine Linux",
        image: "linub-lab:alpine-basic",
        distribution: "Alpine Linux",
        version: "3.23",
        packageSet: "basic",
        shell: "/bin/ash",
        enabled: false
    },
    {
        key: "arch-basic",
        label: "Arch Linux",
        image: "linub-lab:arch-basic",
        distribution: "Arch Linux",
        version: "Rolling",
        packageSet: "basic",
        shell: "/bin/bash",
        enabled: false
    }
];
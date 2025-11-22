const questions = [
    // Cloud Concepts (Questions 1-25)
    {
        question: "What are the three main cloud service models?",
        answers: [
            "IaaS, PaaS, SaaS",
            "Public, Private, Hybrid",
            "CapEx, OpEx, Mixed",
            "Compute, Storage, Network"
        ],
        correct: 0,
        topic: "Cloud Concepts"
    },
    {
        question: "Which cloud deployment model uses resources from both on-premises and cloud?",
        answers: [
            "Public Cloud",
            "Private Cloud",
            "Hybrid Cloud",
            "Community Cloud"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What does CapEx stand for in cloud computing?",
        answers: [
            "Capacity Expenditure",
            "Capital Expenditure",
            "Cloud Expenditure",
            "Compute Expenditure"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which benefit of cloud computing allows you to increase or decrease resources as needed?",
        answers: [
            "High Availability",
            "Geo-distribution",
            "Scalability",
            "Disaster Recovery"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What is the consumption-based pricing model also known as?",
        answers: [
            "CapEx",
            "OpEx",
            "Fixed pricing",
            "Reserved pricing"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which cloud service model provides the most control over the operating system?",
        answers: [
            "SaaS",
            "PaaS",
            "IaaS",
            "FaaS"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What does SaaS stand for?",
        answers: [
            "Server as a Service",
            "Storage as a Service",
            "Software as a Service",
            "Security as a Service"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "Which characteristic allows cloud resources to be accessed from anywhere with internet?",
        answers: [
            "Elasticity",
            "Reliability",
            "Global reach",
            "Security"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What is the ability to increase resources automatically based on demand called?",
        answers: [
            "Vertical scaling",
            "Horizontal scaling",
            "Elasticity",
            "Agility"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "Which cloud deployment model is hosted on third-party infrastructure?",
        answers: [
            "Private Cloud",
            "Public Cloud",
            "Hybrid Cloud",
            "On-premises"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "What is fault tolerance in cloud computing?",
        answers: [
            "Ability to scale resources",
            "Ability to continue operating during component failure",
            "Ability to deploy globally",
            "Ability to reduce costs"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which term describes the ability to quickly adapt to changes in business requirements?",
        answers: [
            "Scalability",
            "Elasticity",
            "Agility",
            "Reliability"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "In PaaS, who is responsible for managing the operating system?",
        answers: [
            "Customer",
            "Cloud provider",
            "Third-party vendor",
            "Both customer and provider"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "What is the primary advantage of using OpEx over CapEx?",
        answers: [
            "Higher performance",
            "Better security",
            "Pay only for what you use",
            "Complete control"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "Which service model requires the least customer management?",
        answers: [
            "IaaS",
            "PaaS",
            "SaaS",
            "All are equal"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What does high availability in cloud computing mean?",
        answers: [
            "Resources are available globally",
            "Resources are always accessible with minimal downtime",
            "Resources can scale automatically",
            "Resources are cheap"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which factor is NOT a benefit of cloud computing?",
        answers: [
            "Predictable costs",
            "Global reach",
            "Guaranteed zero downtime",
            "Scalability"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What is vertical scaling?",
        answers: [
            "Adding more servers",
            "Increasing CPU/RAM on existing resources",
            "Distributing load across regions",
            "Reducing resource allocation"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which cloud model provides dedicated resources for a single organization?",
        answers: [
            "Public Cloud",
            "Private Cloud",
            "Hybrid Cloud",
            "Multi-Cloud"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "What is disaster recovery in cloud computing?",
        answers: [
            "Preventing all failures",
            "Ability to recover from catastrophic failures",
            "Regular system updates",
            "Cost optimization"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which is an example of SaaS?",
        answers: [
            "Azure Virtual Machines",
            "Azure App Service",
            "Microsoft 365",
            "Azure Storage"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What does geo-distribution provide?",
        answers: [
            "Lower costs",
            "Better performance for global users",
            "Increased security",
            "Automatic scaling"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },
    {
        question: "Which responsibility is always the customer's regardless of service model?",
        answers: [
            "Physical security",
            "Network infrastructure",
            "Data and information",
            "Operating system"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "What is horizontal scaling?",
        answers: [
            "Adding more CPU to a VM",
            "Adding more RAM to a server",
            "Adding more instances of resources",
            "Upgrading storage capacity"
        ],
        correct: 2,
        topic: "Cloud Concepts"
    },
    {
        question: "Which cloud benefit allows automatic resource adjustment?",
        answers: [
            "Reliability",
            "Elasticity",
            "Security",
            "Compliance"
        ],
        correct: 1,
        topic: "Cloud Concepts"
    },

    // Azure Architecture and Services (Questions 26-70)
    {
        question: "What is an Azure Region?",
        answers: [
            "A single datacenter",
            "A set of datacenters deployed within a latency-defined perimeter",
            "A resource group",
            "A subscription tier"
        ],
        correct: 1,
        topic: "Azure Architecture"
    },
    {
        question: "What are Availability Zones in Azure?",
        answers: [
            "Different subscription types",
            "Physically separate datacenters within a region",
            "Virtual networks",
            "Resource groups"
        ],
        correct: 1,
        topic: "Azure Architecture"
    },
    {
        question: "What is the primary purpose of Azure Resource Groups?",
        answers: [
            "To increase performance",
            "To logically organize Azure resources",
            "To reduce costs",
            "To improve security"
        ],
        correct: 1,
        topic: "Azure Architecture"
    },
    {
        question: "Which Azure service provides virtual machines?",
        answers: [
            "Azure App Service",
            "Azure Functions",
            "Azure Virtual Machines",
            "Azure Container Instances"
        ],
        correct: 2,
        topic: "Azure Compute"
    },
    {
        question: "What is Azure App Service used for?",
        answers: [
            "Creating virtual machines",
            "Hosting web applications",
            "Storing data",
            "Managing identities"
        ],
        correct: 1,
        topic: "Azure Compute"
    },
    {
        question: "Which Azure service is a serverless compute option?",
        answers: [
            "Azure Virtual Machines",
            "Azure Functions",
            "Azure Kubernetes Service",
            "Azure Virtual Desktop"
        ],
        correct: 1,
        topic: "Azure Compute"
    },
    {
        question: "What is Azure Blob Storage primarily used for?",
        answers: [
            "Relational data",
            "Unstructured data like images and videos",
            "Queue messages",
            "Virtual machine disks only"
        ],
        correct: 1,
        topic: "Azure Storage"
    },
    {
        question: "Which Azure storage service is optimized for storing massive amounts of unstructured text or binary data?",
        answers: [
            "Azure Table Storage",
            "Azure Queue Storage",
            "Azure Blob Storage",
            "Azure File Storage"
        ],
        correct: 2,
        topic: "Azure Storage"
    },
    {
        question: "What is Azure SQL Database?",
        answers: [
            "A NoSQL database",
            "A managed relational database service",
            "A file storage service",
            "A blob storage service"
        ],
        correct: 1,
        topic: "Azure Database"
    },
    {
        question: "Which service provides a fully managed NoSQL database in Azure?",
        answers: [
            "Azure SQL Database",
            "Azure Cosmos DB",
            "Azure Database for MySQL",
            "Azure Synapse Analytics"
        ],
        correct: 1,
        topic: "Azure Database"
    },
    {
        question: "What is Azure Virtual Network (VNet)?",
        answers: [
            "A physical network cable",
            "An isolated network in Azure",
            "A VPN device",
            "A firewall"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "Which service connects on-premises networks to Azure securely?",
        answers: [
            "Azure Load Balancer",
            "Azure VPN Gateway",
            "Azure CDN",
            "Azure Traffic Manager"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "What is Azure ExpressRoute?",
        answers: [
            "A fast virtual machine",
            "A private connection between on-premises and Azure",
            "A content delivery network",
            "A load balancer"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "Which Azure service distributes incoming network traffic across multiple servers?",
        answers: [
            "Azure VPN Gateway",
            "Azure Load Balancer",
            "Azure Application Gateway",
            "Azure Firewall"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "What is Azure Content Delivery Network (CDN) used for?",
        answers: [
            "Database replication",
            "Delivering content to users with low latency",
            "Managing identities",
            "Monitoring resources"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "Which Azure service provides DDoS protection?",
        answers: [
            "Azure Firewall",
            "Azure DDoS Protection",
            "Azure Security Center",
            "Azure Bastion"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "What is Azure Active Directory (Azure AD)?",
        answers: [
            "A file storage service",
            "An identity and access management service",
            "A database service",
            "A networking service"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "Which Azure service helps protect against SQL injection attacks?",
        answers: [
            "Azure Firewall",
            "Azure Application Gateway with WAF",
            "Azure Load Balancer",
            "Azure VPN Gateway"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "What is Azure Key Vault used for?",
        answers: [
            "Storing virtual machines",
            "Storing secrets, keys, and certificates",
            "Storing blob data",
            "Storing databases"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "Which Azure service provides container orchestration?",
        answers: [
            "Azure Container Instances",
            "Azure Kubernetes Service (AKS)",
            "Azure App Service",
            "Azure Functions"
        ],
        correct: 1,
        topic: "Azure Compute"
    },
    {
        question: "What is the purpose of Azure Availability Sets?",
        answers: [
            "To reduce costs",
            "To protect applications from hardware failures",
            "To increase network speed",
            "To manage resources"
        ],
        correct: 1,
        topic: "Azure Architecture"
    },
    {
        question: "How many Availability Zones are typically in an Azure region that supports them?",
        answers: [
            "1",
            "2",
            "3 or more",
            "5"
        ],
        correct: 2,
        topic: "Azure Architecture"
    },
    {
        question: "Which Azure storage tier is most cost-effective for rarely accessed data?",
        answers: [
            "Hot",
            "Cool",
            "Archive",
            "Premium"
        ],
        correct: 2,
        topic: "Azure Storage"
    },
    {
        question: "What is Azure Files used for?",
        answers: [
            "Storing blobs",
            "Managed file shares in the cloud",
            "Queue storage",
            "Table storage"
        ],
        correct: 1,
        topic: "Azure Storage"
    },
    {
        question: "Which redundancy option provides the highest durability for Azure Storage?",
        answers: [
            "LRS (Locally Redundant Storage)",
            "ZRS (Zone Redundant Storage)",
            "GRS (Geo-Redundant Storage)",
            "GZRS (Geo-Zone Redundant Storage)"
        ],
        correct: 3,
        topic: "Azure Storage"
    },
    {
        question: "What is Azure Traffic Manager?",
        answers: [
            "A load balancer for VMs in one region",
            "A DNS-based traffic load balancer for global distribution",
            "A network firewall",
            "A VPN gateway"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "Which Azure service is used for big data analytics?",
        answers: [
            "Azure SQL Database",
            "Azure Cosmos DB",
            "Azure Synapse Analytics",
            "Azure Table Storage"
        ],
        correct: 2,
        topic: "Azure Database"
    },
    {
        question: "What is Azure IoT Hub used for?",
        answers: [
            "Managing virtual machines",
            "Connecting and managing IoT devices",
            "Storing data",
            "Load balancing"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "Which Azure service provides AI and machine learning capabilities?",
        answers: [
            "Azure DevOps",
            "Azure Machine Learning",
            "Azure Monitor",
            "Azure Backup"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "What is Azure DevOps used for?",
        answers: [
            "Managing virtual machines",
            "Development collaboration and CI/CD",
            "Storing data",
            "Network management"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "Which Azure service provides serverless workflows?",
        answers: [
            "Azure Functions",
            "Azure Logic Apps",
            "Azure App Service",
            "Azure Batch"
        ],
        correct: 1,
        topic: "Azure Compute"
    },
    {
        question: "What is Azure Cognitive Services?",
        answers: [
            "A database service",
            "Pre-built AI models and APIs",
            "A storage service",
            "A networking service"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "Which service provides real-time messaging and communication?",
        answers: [
            "Azure Service Bus",
            "Azure Event Grid",
            "Azure SignalR Service",
            "Azure Queue Storage"
        ],
        correct: 2,
        topic: "Azure Services"
    },
    {
        question: "What is Azure Bastion?",
        answers: [
            "A storage service",
            "A secure RDP/SSH connectivity service",
            "A database service",
            "A monitoring service"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "Which Azure service is used for event-driven architectures?",
        answers: [
            "Azure Event Grid",
            "Azure SQL Database",
            "Azure Virtual Network",
            "Azure Monitor"
        ],
        correct: 0,
        topic: "Azure Services"
    },
    {
        question: "What is Azure Site Recovery used for?",
        answers: [
            "Content delivery",
            "Disaster recovery and business continuity",
            "Load balancing",
            "Identity management"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "Which Azure service provides a platform for building, training, and deploying ML models?",
        answers: [
            "Azure Cognitive Services",
            "Azure Machine Learning",
            "Azure Databricks",
            "Azure Bot Service"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "What is the maximum size of a single blob in Azure Blob Storage?",
        answers: [
            "1 TB",
            "5 TB",
            "190 TB",
            "Unlimited"
        ],
        correct: 2,
        topic: "Azure Storage"
    },
    {
        question: "Which Azure service is best for hosting Docker containers without orchestration?",
        answers: [
            "Azure Kubernetes Service",
            "Azure Container Instances",
            "Azure App Service",
            "Azure Batch"
        ],
        correct: 1,
        topic: "Azure Compute"
    },
    {
        question: "What is Azure Front Door?",
        answers: [
            "A VPN service",
            "A global load balancer and CDN",
            "A firewall",
            "An identity service"
        ],
        correct: 1,
        topic: "Azure Networking"
    },
    {
        question: "Which database service is best for globally distributed applications with low latency?",
        answers: [
            "Azure SQL Database",
            "Azure Cosmos DB",
            "Azure Database for PostgreSQL",
            "Azure Table Storage"
        ],
        correct: 1,
        topic: "Azure Database"
    },
    {
        question: "What is Azure Lighthouse?",
        answers: [
            "A monitoring tool",
            "A service for managing multiple tenants",
            "A storage service",
            "A networking service"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which service provides message queuing for asynchronous communication?",
        answers: [
            "Azure Service Bus",
            "Azure Event Hub",
            "Azure SignalR",
            "Azure Notification Hubs"
        ],
        correct: 0,
        topic: "Azure Services"
    },
    {
        question: "What is Azure Databricks?",
        answers: [
            "A SQL database",
            "An Apache Spark-based analytics platform",
            "A storage service",
            "A networking tool"
        ],
        correct: 1,
        topic: "Azure Services"
    },
    {
        question: "Which Azure service is used for streaming data ingestion?",
        answers: [
            "Azure Event Hubs",
            "Azure Service Bus",
            "Azure Queue Storage",
            "Azure Table Storage"
        ],
        correct: 0,
        topic: "Azure Services"
    },

    // Azure Management and Governance (Questions 71-100)
    {
        question: "What is Azure Policy used for?",
        answers: [
            "Creating virtual machines",
            "Enforcing organizational standards and compliance",
            "Managing storage",
            "Load balancing"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which tool provides cost management and billing for Azure?",
        answers: [
            "Azure Advisor",
            "Azure Cost Management",
            "Azure Monitor",
            "Azure Service Health"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Blueprints used for?",
        answers: [
            "Designing networks",
            "Defining repeatable sets of Azure resources",
            "Creating VMs",
            "Monitoring performance"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure service provides recommendations for cost, security, and performance?",
        answers: [
            "Azure Advisor",
            "Azure Monitor",
            "Azure Policy",
            "Azure Blueprints"
        ],
        correct: 0,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Monitor used for?",
        answers: [
            "Creating resources",
            "Collecting and analyzing telemetry data",
            "Managing identities",
            "Storing data"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which tool allows you to manage Azure resources using command-line interface?",
        answers: [
            "Azure Portal",
            "Azure CLI",
            "Azure Advisor",
            "Azure Policy"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Resource Manager (ARM)?",
        answers: [
            "A storage service",
            "The deployment and management service for Azure",
            "A database service",
            "A monitoring tool"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure service provides information about planned maintenance and service issues?",
        answers: [
            "Azure Advisor",
            "Azure Service Health",
            "Azure Monitor",
            "Azure Security Center"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What are ARM templates used for?",
        answers: [
            "Monitoring resources",
            "Infrastructure as Code deployments",
            "Managing costs",
            "Securing resources"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure feature allows you to organize resources with custom metadata?",
        answers: [
            "Resource Groups",
            "Subscriptions",
            "Tags",
            "Management Groups"
        ],
        correct: 2,
        topic: "Azure Management"
    },
    {
        question: "What is the purpose of Management Groups in Azure?",
        answers: [
            "Store data",
            "Organize and manage multiple subscriptions",
            "Create virtual machines",
            "Monitor applications"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure service helps identify and remediate security vulnerabilities?",
        answers: [
            "Azure Policy",
            "Azure Security Center / Microsoft Defender for Cloud",
            "Azure Monitor",
            "Azure Advisor"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "What is Role-Based Access Control (RBAC) in Azure?",
        answers: [
            "A storage mechanism",
            "A way to manage access to Azure resources",
            "A pricing model",
            "A networking protocol"
        ],
        correct: 1,
        topic: "Azure Security"
    },
    {
        question: "Which Azure tool provides a graphical interface for managing resources?",
        answers: [
            "Azure CLI",
            "Azure PowerShell",
            "Azure Portal",
            "Azure Cloud Shell"
        ],
        correct: 2,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Cloud Shell?",
        answers: [
            "A virtual machine",
            "A browser-based command-line tool",
            "A storage service",
            "A database service"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which compliance certification is commonly associated with Azure?",
        answers: [
            "ISO 27001",
            "HTML5",
            "TCP/IP",
            "HTTP/2"
        ],
        correct: 0,
        topic: "Azure Governance"
    },
    {
        question: "What is the Trust Center in Azure?",
        answers: [
            "A data center location",
            "A resource providing compliance and security information",
            "A monitoring tool",
            "A billing service"
        ],
        correct: 1,
        topic: "Azure Governance"
    },
    {
        question: "Which Azure feature prevents accidental deletion of resources?",
        answers: [
            "Resource Tags",
            "Resource Locks",
            "RBAC",
            "Azure Policy"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Arc?",
        answers: [
            "A storage service",
            "A service for managing on-premises and multi-cloud resources",
            "A database service",
            "A networking tool"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which pricing calculator helps estimate Azure costs before deployment?",
        answers: [
            "Azure Cost Management",
            "Azure Pricing Calculator",
            "Azure Advisor",
            "Azure Monitor"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What is the Azure Total Cost of Ownership (TCO) Calculator used for?",
        answers: [
            "Calculating VM sizes",
            "Comparing on-premises costs with Azure costs",
            "Monitoring resource usage",
            "Managing subscriptions"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure service provides centralized logging?",
        answers: [
            "Azure Storage",
            "Azure Log Analytics",
            "Azure SQL Database",
            "Azure Cosmos DB"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "What is Azure Automation used for?",
        answers: [
            "Creating virtual machines",
            "Automating repetitive tasks and configuration management",
            "Storing data",
            "Load balancing"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which Azure service helps with compliance reporting?",
        answers: [
            "Azure Compliance Manager",
            "Azure Policy",
            "Azure Monitor",
            "Azure Advisor"
        ],
        correct: 1,
        topic: "Azure Governance"
    },
    {
        question: "What is the Service Level Agreement (SLA)?",
        answers: [
            "A pricing model",
            "A performance and uptime guarantee",
            "A security protocol",
            "A storage tier"
        ],
        correct: 1,
        topic: "Azure Governance"
    },
    {
        question: "Which Azure PowerShell module is used for managing Azure resources?",
        answers: [
            "Az module",
            "AzureRM module (deprecated)",
            "Azure module",
            "Cloud module"
        ],
        correct: 0,
        topic: "Azure Management"
    },
    {
        question: "What is the purpose of Azure Resource Tags?",
        answers: [
            "To increase performance",
            "To organize and categorize resources for management and billing",
            "To improve security",
            "To reduce costs automatically"
        ],
        correct: 1,
        topic: "Azure Management"
    },
    {
        question: "Which type of resource lock prevents modification and deletion?",
        answers: [
            "ReadOnly",
            "CanNotDelete",
            "FullLock",
            "Delete"
        ],
        correct: 0,
        topic: "Azure Management"
    },
    {
        question: "What does the Composite SLA represent?",
        answers: [
            "The SLA of a single service",
            "The combined SLA of multiple dependent services",
            "The cost of services",
            "The performance metric"
        ],
        correct: 1,
        topic: "Azure Governance"
    },
    {
        question: "Which Azure tool can deploy resources across multiple subscriptions?",
        answers: [
            "Azure Portal",
            "Azure Blueprints",
            "Azure Advisor",
            "Azure Monitor"
        ],
        correct: 1,
        topic: "Azure Management"
    }
];

export interface CliOptions {
    models?: string;
    tier?: 'cheap' | 'standard' | 'premium';
    context?: '100k' | '1m' | 'auto';
    ignore?: string;
    diff?: boolean;
    // output?: string; // Deprecated for outputDir
    outputDir?: string; // DoD: Change to outputDir
    failOnError?: boolean;
    summaryOnly?: boolean;
    tokenLimit?: number;
    reviewType?: string;
    include?: string;
    ignorePatterns?: string;
    style?: string;
    compress?: boolean;
    removeComments?: boolean;
    removeEmptyLines?: boolean;
    outputShowLineNumbers?: boolean;
    headerText?: string;
    instructionFilePath?: string;
    topFilesLen?: number;
    tokenCountEncoding?: string;
    passThreshold?: 'strict' | 'lenient' | 'none'; // DoD: Add pass threshold type
    agentModel?: string; // DoD: Add agent model
    skipApiKeyValidation?: boolean;
    enhancedReport?: boolean;
    task?: string;
    doc?: string[];
    verbose?: boolean;
    quiet?: boolean;
    version?: boolean;
    input?: string; // Path to pre-existing context file (or '-' for STDIN)
    badge?: boolean | string; // Embed badge in README.md (optionally specify path)
    markupPercent?: number;
    // DoD: Add placeholder for --docs if needed down the line
}

export interface ReviewCategory {
    name: string;
    description: string;
}

export interface ModelInfo {
    id: string;
    name: string;
    description?: string;
}

export interface ModelMetrics {
    model: ModelInfo;
    status: string;
    latencyMs: number | string;
    cost: number;
    totalTokens: number;
    costPer1kTokens: number;
    error?: string;
}

export interface ReviewPricing {
    markupPercent: number;
    providerCost: number;
    customerPrice: number;
}

export interface CodeExample {
    code: string;
    language: string;
}

export interface ReviewFinding {
    title: string;
    description: string;
    category: ReviewCategory;
    modelAgreements: Record<string, boolean>;
    codeExample?: CodeExample;
    recommendation?: string;
    isStrength: boolean;
    filePath?: string; // File path where the finding was identified
    startLine?: number; // Starting line number of the finding
    endLine?: number; // Ending line number of the finding
}

export interface ModelInsight {
    model: ModelInfo;
    insight: string;
    details: string;
}

export interface CategoryAgreementAnalysis {
    area: string;
    highAgreement: string[];
    partialAgreement: string[];
    disagreement: string[];
}

export interface AgreementStatistics {
    category: string;
    allThreeModels: number;
    twoModels: number;
    oneModel: number;
}

export enum Priority {
    HIGH = 'High Priority',
    MEDIUM = 'Medium Priority',
    LOW = 'Low Priority',
}

export interface CodeReviewReport {
    projectName: string;
    reviewDate: string;
    categories: ReviewCategory[];
    models: ModelInfo[];
    modelMetrics: ModelMetrics[];
    keyStrengths: ReviewFinding[];
    keyAreasForImprovement: ReviewFinding[];
    findingsByCategory: Record<string, ReviewFinding[]>;
    modelInsights: ModelInsight[];
    agreementAnalysis: CategoryAgreementAnalysis[];
    agreementStatistics: AgreementStatistics[];
    pricing?: ReviewPricing;
}

export interface ModelReviewResult {
    model: string;
    summary: string;
    review: string;
    metrics: {
        latency: number;
        tokenInput: number;
        tokenOutput: number;
        tokenTotal: number;
        cost: string;
        error?: string;
    };
    error: boolean;
}

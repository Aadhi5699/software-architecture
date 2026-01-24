import { Project, SourceFile, ClassDeclaration } from "ts-morph";

export class CKAnalyzer {
    private project: Project;
    private dependencyMap: Map<string, Set<string>> = new Map();

    constructor(tsConfigPath: string) {
        this.project = new Project({
            tsConfigFilePath: tsConfigPath
        });
    }

    analyze(): void {
        const sourceFiles = this.project.getSourceFiles("src/day2/**/*.ts");

        this.buildDependencyGraph(sourceFiles);

        for (const file of sourceFiles) {
            console.log(`\nFile: ${file.getBaseName()}`);

            // Coupling + Instability (module-level)
            this.calculateCoupling(file);
            this.calculateInstability(file);

            for (const cls of file.getClasses()) {
                const className = cls.getName();
                if (!className) continue;

                console.log(`\nClass: ${className}`);
                this.calculateWMC(cls);
                this.calculateDIT(cls);
            }
        }
    }

    // =======================
    // DAY 1 METRICS
    // =======================

    private calculateWMC(cls: ClassDeclaration): void {
        const methods = cls.getMethods();
        console.log(`  WMC: ${methods.length}`);
    }

    private calculateDIT(cls: ClassDeclaration): void {
        let depth = 1;
        let base = cls.getBaseClass();

        while (base) {
            depth++;
            base = base.getBaseClass();
        }

        console.log(`  DIT: ${depth}`);
    }

    // =======================
    // DAY 2 METRICS
    // =======================

    private buildDependencyGraph(files: SourceFile[]): void {
        for (const file of files) {
            const fromPath = file.getFilePath();

            for (const imp of file.getImportDeclarations()) {
                const toFile = imp.getModuleSpecifierSourceFile();
                if (!toFile) continue;

                const toPath = toFile.getFilePath();

                if (!this.dependencyMap.has(toPath)) {
                    this.dependencyMap.set(toPath, new Set());
                }

                // incoming dependency: fromPath → toPath
                this.dependencyMap.get(toPath)!.add(fromPath);
            }
        }
    }

    private calculateCoupling(file: SourceFile): void {
        const ce = file.getImportDeclarations().length;
        console.log(`  Ce (Efferent Coupling): ${ce}`);
    }

    private calculateCa(file: SourceFile): number {
        return this.dependencyMap.get(file.getFilePath())?.size ?? 0;
    }

    private calculateInstability(file: SourceFile): void {
        const ce = file.getImportDeclarations().length;
        const ca = this.calculateCa(file);

        const instability =
            ce + ca === 0 ? 0 : ce / (ce + ca);

        console.log(`  Ca (Afferent Coupling): ${ca}`);
        console.log(`  Instability (I): ${instability.toFixed(2)}`);
    }
}

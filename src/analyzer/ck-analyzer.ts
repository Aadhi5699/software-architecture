import { Project } from "ts-morph";

export class CKAnalyzer {
    private project: Project;

    constructor(tsConfigPath: string) {
        this.project = new Project({
            tsConfigFilePath: tsConfigPath
        });
    }

    analyze(): void {
        const sourceFiles = this.project.getSourceFiles("src/day1/**/*.ts");

        for (const file of sourceFiles) {
            console.log(`\nFile: ${file.getBaseName()}`);

            for (const cls of file.getClasses()) {
                const className = cls.getName();
                if (!className) continue;

                console.log(`\nClass: ${className}`);

                this.calculateWMC(cls);
                this.calculateDIT(cls);
            }
        }
    }

    private calculateWMC(cls: any): void {
        const methods = cls.getMethods();
        console.log(`  WMC: ${methods.length}`);
    }

    private calculateDIT(cls: any): void {
        let depth = 1;
        let base = cls.getBaseClass();

        while (base) {
            depth++;
            base = base.getBaseClass();
        }

        console.log(`  DIT: ${depth}`);
    }
}

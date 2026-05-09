import type { Module } from "@/types/course";
import { setupModule } from "./modules/01-setup";
import { variablesModule } from "./modules/02-variables";
import { operatorsModule } from "./modules/03-operators";
import { stringsModule } from "./modules/04-strings";
import { collectionsModule } from "./modules/05-collections";
import { conditionalsModule } from "./modules/06-conditionals";
import { loopsModule } from "./modules/07-loops";
import { functionsModule } from "./modules/08-functions";
import { scopeLambdaModule } from "./modules/09-scope-lambda";
import { comprehensionsModule } from "./modules/10-comprehensions";
import { modulesPackagesModule } from "./modules/11-modules-packages";
import { fileHandlingModule } from "./modules/12-file-handling";
import { errorsModule } from "./modules/13-errors";
import { oopModule } from "./modules/14-oop";
import { inheritanceModule } from "./modules/15-inheritance";
import { iteratorsGeneratorsModule } from "./modules/16-iterators-generators";
import { decoratorsModule } from "./modules/17-decorators";
import { contextManagersModule } from "./modules/18-context-managers";
import { regexModule } from "./modules/19-regex";
import { datetimeModule } from "./modules/20-datetime";
import { jsonModule } from "./modules/21-json";
import { venvPipModule } from "./modules/22-venv-pip";
import { stdlibModule } from "./modules/23-stdlib";
import { typeHintsModule } from "./modules/24-type-hints";
import { dataclassesModule } from "./modules/25-dataclasses";
import { asyncModule } from "./modules/26-async";
import { testingModule } from "./modules/27-testing";
import { debuggingModule } from "./modules/28-debugging";
import { memoryModule } from "./modules/29-memory";
import { performanceModule } from "./modules/30-performance";
import { interviewPatternsModule } from "./modules/31-interview-patterns";
import { interviewQuestionsModule } from "./modules/32-interview-questions";
import { miniProjectsModule } from "./modules/33-mini-projects";

export const modules: Module[] = [
  setupModule,
  variablesModule,
  operatorsModule,
  stringsModule,
  collectionsModule,
  conditionalsModule,
  loopsModule,
  functionsModule,
  scopeLambdaModule,
  comprehensionsModule,
  modulesPackagesModule,
  fileHandlingModule,
  errorsModule,
  oopModule,
  inheritanceModule,
  iteratorsGeneratorsModule,
  decoratorsModule,
  contextManagersModule,
  regexModule,
  datetimeModule,
  jsonModule,
  venvPipModule,
  stdlibModule,
  typeHintsModule,
  dataclassesModule,
  asyncModule,
  testingModule,
  debuggingModule,
  memoryModule,
  performanceModule,
  interviewPatternsModule,
  interviewQuestionsModule,
  miniProjectsModule,
];

export function moduleBySlug(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

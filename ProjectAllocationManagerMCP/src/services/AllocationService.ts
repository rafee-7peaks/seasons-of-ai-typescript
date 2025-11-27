import { readFile } from "fs/promises";
import { join } from "path";
import { Allocation } from "../models/Allocation.js";
import { Engineer } from "../models/Engineer.js";
import { Project } from "../models/Project.js";

export class AllocationService {
  private engineers: Engineer[] = [];
  private projects: Project[] = [];
  private allocations: Allocation[] = [];
  private dataFolder: string;

  constructor(dataFolder?: string) {
    this.dataFolder = dataFolder || join(process.cwd(), "dist", "data");
  }

  async getEngineersAsync(): Promise<Engineer[]> {
    return this.engineers;
  }

  async getProjectsAsync(): Promise<Project[]> {
    return this.projects;
  }

  async getAllocationsAsync(): Promise<Allocation[]> {
    return this.allocations;
  }

  async getEngineerByIdAsync(id: string): Promise<Engineer | null> {
    return this.engineers.find((e) => e.id === id) || null;
  }

  async getProjectByIdAsync(id: string): Promise<Project | null> {
    return this.projects.find((p) => p.id === id) || null;
  }

  async getAllocationByIdAsync(id: string): Promise<Allocation | null> {
    return this.allocations.find((a) => a.id === id) || null;
  }

  async getAllocationsByEngineerIdAsync(engineerId: string): Promise<Allocation[]> {
    return this.allocations.filter((a) => a.engineerId === engineerId);
  }

  async getAllocationsByProjectIdAsync(projectId: string): Promise<Allocation[]> {
    return this.allocations.filter((a) => a.projectId === projectId);
  }

  async allocateEngineerAsync(
    engineerId: string,
    projectId: string,
    allocationPercentage: number,
    startDate?: string,
    endDate?: string
  ): Promise<{ success: boolean; message: string; allocation: Allocation | null }> {
    const engineer = await this.getEngineerByIdAsync(engineerId);
    if (!engineer) {
      return { success: false, message: `Engineer with ID '${engineerId}' not found.`, allocation: null };
    }

    const project = await this.getProjectByIdAsync(projectId);
    if (!project) {
      return { success: false, message: `Project with ID '${projectId}' not found.`, allocation: null };
    }

    if (allocationPercentage < 1 || allocationPercentage > 100) {
      return { success: false, message: "Allocation percentage must be between 1 and 100.", allocation: null };
    }

    let parsedStartDate: Date;
    if (!startDate || startDate.trim() === "") {
      parsedStartDate = new Date();
      parsedStartDate.setHours(0, 0, 0, 0);
    } else {
      parsedStartDate = new Date(startDate);
      if (isNaN(parsedStartDate.getTime())) {
        return { success: false, message: `Invalid start date format: '${startDate}'.`, allocation: null };
      }
    }

    let parsedEndDate: Date | null = null;
    if (endDate && endDate.trim() !== "") {
      parsedEndDate = new Date(endDate);
      if (isNaN(parsedEndDate.getTime())) {
        return { success: false, message: `Invalid end date format: '${endDate}'.`, allocation: null };
      }

      if (parsedEndDate <= parsedStartDate) {
        return { success: false, message: "End date must be after start date.", allocation: null };
      }
    }

    const existingAllocations = await this.getAllocationsByEngineerIdAsync(engineerId);
    const overlappingAllocations = existingAllocations.filter((a) => {
      const existingStart = a.startDate;
      const existingEnd = a.endDate;

      if (parsedEndDate && existingEnd) {
        return parsedStartDate < existingEnd && parsedEndDate > existingStart;
      } else if (!parsedEndDate && existingEnd) {
        return parsedStartDate < existingEnd;
      } else if (parsedEndDate && !existingEnd) {
        return parsedEndDate > existingStart;
      } else {
        return true;
      }
    });

    if (overlappingAllocations.length > 0) {
      const totalAllocation = overlappingAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0) + allocationPercentage;
      if (totalAllocation > 100) {
        const currentAllocation = overlappingAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0);
        return {
          success: false,
          message: `Engineer '${engineer.name}' is over-allocated. Current allocation during this period: ${currentAllocation}%. Adding ${allocationPercentage}% would result in ${totalAllocation}% total allocation.`,
          allocation: null,
        };
      }
    }

    const duplicateAllocation = overlappingAllocations.find((a) => a.projectId === projectId);
    if (duplicateAllocation) {
      const endDateStr = duplicateAllocation.endDate
        ? duplicateAllocation.endDate.toISOString().split("T")[0]
        : "indefinite";
      return {
        success: false,
        message: `Engineer '${engineer.name}' is already allocated to project '${project.name}' from ${duplicateAllocation.startDate.toISOString().split("T")[0]} to ${endDateStr}.`,
        allocation: null,
      };
    }

    const newAllocation: Allocation = {
      id: `alloc-${crypto.randomUUID().substring(0, 8)}`,
      engineerId,
      projectId,
      allocationPercentage,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
    };

    this.allocations.push(newAllocation);

    const message = !parsedEndDate
      ? `Successfully allocated ${allocationPercentage}% of ${engineer.name} to ${project.name} starting from ${parsedStartDate.toISOString().split("T")[0]} (indefinite).`
      : `Successfully allocated ${allocationPercentage}% of ${engineer.name} to ${project.name} from ${parsedStartDate.toISOString().split("T")[0]} to ${parsedEndDate.toISOString().split("T")[0]}.`;

    return { success: true, message, allocation: newAllocation };
  }

  async updateAllocationAsync(
    allocationId: string,
    allocationPercentage?: number,
    startDate?: string,
    endDate?: string
  ): Promise<{ success: boolean; message: string; allocation: Allocation | null }> {
    const allocation = await this.getAllocationByIdAsync(allocationId);
    if (!allocation) {
      return { success: false, message: `Allocation with ID '${allocationId}' not found.`, allocation: null };
    }

    const engineer = await this.getEngineerByIdAsync(allocation.engineerId);
    const project = await this.getProjectByIdAsync(allocation.projectId);

    if (!engineer || !project) {
      return { success: false, message: "Associated engineer or project not found.", allocation: null };
    }

    let parsedStartDate = allocation.startDate;
    let parsedEndDate = allocation.endDate;

    if (startDate && startDate.trim() !== "") {
      parsedStartDate = new Date(startDate);
      if (isNaN(parsedStartDate.getTime())) {
        return { success: false, message: `Invalid start date format: '${startDate}'.`, allocation: null };
      }
    }

    if (endDate && endDate.trim() !== "") {
      parsedEndDate = new Date(endDate);
      if (isNaN(parsedEndDate.getTime())) {
        return { success: false, message: `Invalid end date format: '${endDate}'.`, allocation: null };
      }
    }

    if (parsedEndDate && parsedEndDate <= parsedStartDate) {
      return { success: false, message: "End date must be after start date.", allocation: null };
    }

    let newAllocationPercentage = allocation.allocationPercentage;
    if (allocationPercentage !== undefined) {
      if (allocationPercentage < 1 || allocationPercentage > 100) {
        return { success: false, message: "Allocation percentage must be between 1 and 100.", allocation: null };
      }
      newAllocationPercentage = allocationPercentage;
    }

    const existingAllocations = (await this.getAllocationsByEngineerIdAsync(allocation.engineerId)).filter(
      (a) => a.id !== allocationId
    );

    const overlappingAllocations = existingAllocations.filter((a) => {
      const existingStart = a.startDate;
      const existingEnd = a.endDate;

      if (parsedEndDate && existingEnd) {
        return parsedStartDate < existingEnd && parsedEndDate > existingStart;
      } else if (!parsedEndDate && existingEnd) {
        return parsedStartDate < existingEnd;
      } else if (parsedEndDate && !existingEnd) {
        return parsedEndDate > existingStart;
      } else {
        return true;
      }
    });

    if (overlappingAllocations.length > 0) {
      const totalAllocation = overlappingAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0) + newAllocationPercentage;
      if (totalAllocation > 100) {
        const currentAllocation = overlappingAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0);
        return {
          success: false,
          message: `Engineer '${engineer.name}' would be over-allocated. Current allocation during this period: ${currentAllocation}%. Adding ${newAllocationPercentage}% would result in ${totalAllocation}% total allocation.`,
          allocation: null,
        };
      }
    }

    const duplicateAllocation = overlappingAllocations.find((a) => a.projectId === allocation.projectId);
    if (duplicateAllocation) {
      const endDateStr = duplicateAllocation.endDate
        ? duplicateAllocation.endDate.toISOString().split("T")[0]
        : "indefinite";
      return {
        success: false,
        message: `Engineer '${engineer.name}' is already allocated to project '${project.name}' from ${duplicateAllocation.startDate.toISOString().split("T")[0]} to ${endDateStr} in allocation '${duplicateAllocation.id}'.`,
        allocation: null,
      };
    }

    allocation.allocationPercentage = newAllocationPercentage;
    allocation.startDate = parsedStartDate;
    allocation.endDate = parsedEndDate;

    const message = !parsedEndDate
      ? `Successfully updated allocation. ${engineer.name} is now ${newAllocationPercentage}% allocated to ${project.name} starting from ${parsedStartDate.toISOString().split("T")[0]} (indefinite).`
      : `Successfully updated allocation. ${engineer.name} is now ${newAllocationPercentage}% allocated to ${project.name} from ${parsedStartDate.toISOString().split("T")[0]} to ${parsedEndDate.toISOString().split("T")[0]}.`;

    return { success: true, message, allocation };
  }

  async loadDataAsync(): Promise<void> {
    try {
      const engineersPath = join(this.dataFolder, "engineers.json");
      const engineersJson = await readFile(engineersPath, "utf-8");
      const engineers = JSON.parse(engineersJson) as Engineer[];
      this.engineers.push(...engineers);
      console.log(`Loaded ${engineers.length} engineers.`);
    } catch (error) {
      // Ignore if file doesn't exist
    }

    try {
      const projectsPath = join(this.dataFolder, "projects.json");
      const projectsJson = await readFile(projectsPath, "utf-8");
      const projects = JSON.parse(projectsJson) as Project[];
      this.projects.push(...projects);
    } catch (error) {
      // Ignore if file doesn't exist
    }

    try {
      const allocationsPath = join(this.dataFolder, "allocations.json");
      const allocationsJson = await readFile(allocationsPath, "utf-8");
      const allocations = JSON.parse(allocationsJson, (key, value) => {
        if (key === "startDate" || key === "endDate") {
          return value ? new Date(value) : null;
        }
        return value;
      }) as Allocation[];
      this.allocations.push(...allocations);
    } catch (error) {
      // Ignore if file doesn't exist
    }
  }
}

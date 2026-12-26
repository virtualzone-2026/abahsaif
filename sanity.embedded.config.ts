"use client";
import { defineConfig } from "sanity";
import config from "./sanity.config.js";
export default defineConfig({ ...config, basePath: "/studio" });

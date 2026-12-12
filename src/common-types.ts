import { type Contract } from "@midnightntwrk/compact-js";

export type ContractCtor<TContract extends Contract<any, any>> = new (...args: any[]) => TContract;
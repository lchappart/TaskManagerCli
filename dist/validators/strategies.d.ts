export type ValidationResult = {
    valid: boolean;
    errors?: string[];
};
export declare const isEmail: (value?: string) => boolean;
export declare const validateStringLength: (value: unknown, min?: number, max?: number) => boolean;
export declare const validateDateString: (value?: string) => boolean;
export declare const validateNumber: (value: unknown) => boolean;
export declare const validateTask: (obj: any, isUpdate?: boolean) => ValidationResult;
export declare const validateUser: (obj: any, isUpdate?: boolean) => ValidationResult;
declare const _default: {
    isEmail: (value?: string) => boolean;
    validateStringLength: (value: unknown, min?: number, max?: number) => boolean;
    validateDateString: (value?: string) => boolean;
    validateNumber: (value: unknown) => boolean;
    validateTask: (obj: any, isUpdate?: boolean) => ValidationResult;
    validateUser: (obj: any, isUpdate?: boolean) => ValidationResult;
};
export default _default;
//# sourceMappingURL=strategies.d.ts.map
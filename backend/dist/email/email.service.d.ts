import { OnModuleInit } from '@nestjs/common';
export declare class EmailService implements OnModuleInit {
    private transporter;
    onModuleInit(): Promise<void>;
    sendConfirmation(to: string, details: {
        date: Date;
        startAt: string;
        endAt: string;
    }): Promise<void>;
    sendCancellation(to: string, details: {
        date: Date;
    }): Promise<void>;
}

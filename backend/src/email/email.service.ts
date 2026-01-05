import { Injectable, OnModuleInit } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService implements OnModuleInit {
    private transporter: nodemailer.Transporter;

    async onModuleInit() {
        // Generate test SMTP service account from ethereal.email
        // Only needed if you don't have a real mail account for testing
        const testAccount = await nodemailer.createTestAccount();

        this.transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: testAccount.user, // generated ethereal user
                pass: testAccount.pass, // generated ethereal password
            },
        });

        console.log('Ethereal Email Configured');
        console.log('User:', testAccount.user);
    }

    async sendConfirmation(to: string, details: { date: Date; startAt: string; endAt: string }) {
        const info = await this.transporter.sendMail({
            from: '"Booking System" <system@booking.com>',
            to: to,
            subject: 'Booking Confirmed! ✅',
            text: `Your booking is confirmed for ${details.date.toDateString()} from ${details.startAt} to ${details.endAt}.`,
            html: `
        <h1>Booking Confirmed!</h1>
        <p>Your reservation has been successfully created.</p>
        <ul>
            <li><strong>Date:</strong> ${details.date.toDateString()}</li>
            <li><strong>Time:</strong> ${details.startAt} - ${details.endAt}</li>
        </ul>
        <p>Thank you for using our service.</p>
      `,
        });

        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    }

    async sendCancellation(to: string, details: { date: Date }) {
        const info = await this.transporter.sendMail({
            from: '"Booking System" <system@booking.com>',
            to: to,
            subject: 'Booking Cancelled ❌',
            text: `Your booking for ${details.date.toDateString()} has been cancelled.`,
            html: `
        <h1>Booking Cancelled</h1>
        <p>Your reservation for <strong>${details.date.toDateString()}</strong> has been cancelled as requested.</p>
      `,
        });

        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    }
}

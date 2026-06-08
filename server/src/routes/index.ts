import express, { Router } from 'express';
import { imageUploadRoute } from '../modules/imageUpload/imageUpload.route';
import { uiRoute } from '../modules/ui/ui.route';


const router = Router();

const moduleRoutes = [
    {
        path: "/image-upload",
        route: imageUploadRoute
    },
    {
        path: "/ui",
        route: uiRoute
    }
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
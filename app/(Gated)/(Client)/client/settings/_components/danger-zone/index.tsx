"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { deleteClientSettings } from "@/store/reducers/client-settings-slice";
import type { AppDispatch } from "@/store/store";
import { SubsectionHeader } from "../sections/subsection-header";

const DangerZone = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [isDeactivating, setIsDeactivating] = useState(false);

  const handleDeleteSettings = () => {
    setIsDeactivating(true);
    dispatch(deleteClientSettings()).finally(() => setIsDeactivating(false));
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-destructive/10 rounded-lg flex items-center justify-center">
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mt-1">Irreversible actions that affect your account</p>
        </div>
      </div>

      <div className="space-y-6">
        <Card className="border-destructive/50">
          <CardHeader className="pb-4">
            <SubsectionHeader title="Delete Settings" description="Permanently delete all your settings and preferences" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-destructive/5 rounded-lg border border-destructive/20">
              <div className="flex items-start gap-3">
                <Trash2 className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <p className="text-sm font-medium text-destructive">Delete All Settings</p>
                  <p className="text-sm text-muted-foreground">This will permanently delete all your settings and preferences. This action cannot be undone.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" disabled={isDeactivating}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    {isDeactivating ? "Deleting..." : "Delete All Settings"}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-5 w-5" />
                      Confirm Settings Deletion
                    </AlertDialogTitle>
                    <AlertDialogDescription className="space-y-2">
                      <p>Are you sure you want to delete all your settings?</p>
                      <p className="text-sm text-muted-foreground">This action will:</p>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>Delete all your preferences</li>
                        <li>Reset your security settings</li>
                        <li>Remove your notification preferences</li>
                        <li>Clear your billing information</li>
                        <li>Reset your verification status</li>
                      </ul>
                      <p className="text-sm font-medium text-destructive">This action cannot be undone!</p>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteSettings} className="bg-destructive hover:bg-destructive/90">
                      Yes, Delete All Settings
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DangerZone;

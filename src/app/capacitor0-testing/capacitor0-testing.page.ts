import { Component, OnInit } from '@angular/core';
// import { Plugins, CameraResultType, CameraSource } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

// const { Camera } = Plugins;

@Component({
  selector: 'app-capacitor0-testing',
  templateUrl: './capacitor0-testing.page.html',
  styleUrls: ['./capacitor0-testing.page.scss'],
})
export class Capacitor0TestingPage implements OnInit {
  constructor() {}

  ngOnInit() {}

  async takePicture() {
    await Camera.requestPermissions();
    const image = await Camera.getPhoto({
      quality: 50,
      source: CameraSource.Prompt,
      width: 600,
      allowEditing: true,
      resultType: CameraResultType.DataUrl,
    });

    // image.webPath will contain a path that can be set as an image src.
    // You can access the original file using image.path, which can be
    // passed to the Filesystem API to read the raw data of the image,
    // if desired (or pass resultType: CameraResultType.Base64 to getPhoto)
    var imageUrl = image.webPath;

    // Can be set to the src of an image now
    // imageElement.src = imageUrl;
  }
}

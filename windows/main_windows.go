package main

import (
	"embed"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"runtime"
	"unsafe"

	webview2 "github.com/jchv/go-webview2"
	"github.com/jchv/go-webview2/webviewloader"
	"golang.org/x/sys/windows"
)

const gameHost = "kissclub.local"

//go:embed game
var content embed.FS

func unpackAssets(root string) error {
	return fs.WalkDir(content, "game", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		destination := filepath.Join(root, filepath.FromSlash(path))
		if entry.IsDir() {
			return os.MkdirAll(destination, 0700)
		}
		data, err := content.ReadFile(path)
		if err != nil {
			return err
		}
		return os.WriteFile(destination, data, 0600)
	})
}

func run() error {
	version, err := webviewloader.GetInstalledVersion()
	if err != nil || version == "" {
		return fmt.Errorf("Установите Microsoft Edge WebView2 Runtime с сайта Microsoft и повторно откройте игру.")
	}
	cache, err := os.UserCacheDir()
	if err != nil {
		return err
	}
	temp, err := os.MkdirTemp("", "KissClub-")
	if err != nil {
		return err
	}
	defer os.RemoveAll(temp)
	if err := unpackAssets(temp); err != nil {
		return err
	}

	view := webview2.NewWithOptions(webview2.WebViewOptions{
		DataPath:  filepath.Join(cache, "KissClub", "WebView2"),
		AutoFocus: true,
		WindowOptions: webview2.WindowOptions{
			Title: "КиссКлуб", Width: 1000, Height: 740, IconId: 1,
		},
	})
	if view == nil {
		return fmt.Errorf("Не удалось открыть окно WebView2.")
	}
	defer view.Destroy()
	view.SetSize(360, 480, webview2.HintMin)
	if err := webview2.MapLocalAssets(view, gameHost, filepath.Join(temp, "game")); err != nil {
		return err
	}
	view.Navigate("https://" + gameHost + "/index.html")
	view.Run()
	return nil
}

func main() {
	runtime.LockOSThread()
	if err := run(); err != nil {
		title, _ := windows.UTF16PtrFromString("КиссКлуб")
		message, _ := windows.UTF16PtrFromString(err.Error())
		dialog := windows.NewLazySystemDLL("user32.dll").NewProc("MessageBoxW")
		_, _, _ = dialog.Call(0, uintptr(unsafe.Pointer(message)), uintptr(unsafe.Pointer(title)), 0x10)
	}
}

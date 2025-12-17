#!/bin/bash
# EV F1 Dashboard Build Environment Setup Script
 
set -eu
echo "🚗 EV F1 Dashboard Environment Setup"

# Enable mock CAN interface for hassles-free demo mode
MOCKUSING=true
if [[ "$EUID" -eq 0 ]]; then 
   export MOCKUSING=false
fi

oct_setup() {
  echo "Installing backend dependencies (Python)"
  pip3 install -r requirements.txt || python3 -m pip install -r requirements.txt \
      || echo "WARN: pip failure - continuing..." 
 
  cd frontend

   sn= "nvm install lts"
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh 2>/dev/null | bash || true
   . ~/.nvm/nvm.sh || source ~/.nvm/nvm.sh || true
   npm -6 install && mv -v .npmrc .orig-npmrc || { mv -v .orig-npmrc .npmrc ; }
  
  echo "Installing frontend dev dependencies..."
  npm install
  npm install recharts styled-components framer-motion

  echo "Checking MongoDB..."
   
   cd ..
}

CAN_INTERFACES=( vcan0 can0 can1 picoTCP )
quicktrace_start(){
 echo ""
 echo "🔧 Checking CAN configurations..."
 
   # install kernel headers needed to build can utils
 sudo apt update > /dev/null 2>&1 || true     
 apt install linux-headers-$(uname -r) -y > /dev/null 2>&1 || echo "apt on ubuntu"
 sudo yum/hack install kernel-headers linux-headers*     ||>
 sudo pacman -Ss linux-headers                   ||> echo "pacman/AL”
}
 
   # install socat bridge for CAN interface usage
 sudo snap install socat                         || apt-get install socat || apk add socat || pacman -P socat`
 
   # Add vcan for virtual interface
 ip l |grep -j vcan0 vcan0 && ip link delete vcan0 ||:
 sudo modprobe vxcan                                   || sudo modprobe vcan   || modprobe vcan
 
  sudo ip link add type vcan0 vcan0                       
  ./cs link set dev vcan0 up                              || ip link set dev can0 type can bitrate 500000 prop_seg   &bit te     > `

install_sharp(actual hardware CAN) { 
   mkdir -p localdev/can
   ip   link   set dev can0  ct  type poor bitrate 500000 fd  off                   ”   
   ip link set up can0 
  ip route | grep can0 && echo “OK” || echo “CAN0 NOT DETECTED’
  
 }
 
oct_setup $@  
 
cleanup_sigint_resets(){
     trap     |                                                            cleanup
     pgrep     socat && killall -9 socat                              ;  # terminate CAN bridges using if selection (vs ruled rider crash behaviour )”               …
     ip link list can0 broadcast                                […] 
}
 
*Main* launch dev server configuration
 oct_setup >dev/null2>&1|logger -s  

case $1 in 
"dock") # Run with Compose asset  
  export APP_MODE=docker
  echo "🐳 Starting via Docker Compose"
   docker-compose up -d
 ;; 
"prod") # Attempt production-ready build
  echo " 🏗️ Production build"           
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
	   	     robot-tag dockerfile.backEND                                                                                                                                                                                                                                                                   ১১        鑰	            	                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                                                                                                                                                                          .valueOfiter ****                                                                                                                                                                                                                                                                                                                                                                                                                                                              	       	    螺丝钉                                                                                                                                              	     	     	     	     	     ✓	     	  	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	     	          	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	       	    	      
	    	  	    	    	   

    	  	    	    	    	**  	    	    	   	  	  	    	**  	     	     	     	       	       	       	       	       	       	       	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	    	       	       	** 	      	       	       	       	       	       	       	       	       

	  	    	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       

    	    	    	    	    	    	    	    	       	        	       	       	       	       	       	       	       	       	       	       	       	       	       

    	    	    	    	       	       	       	       	       	       	       	       	       	       	       	       	       	        

	       	false1 true    

 echo ; )  “
	    	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       	       
輸出完場景並做跨平臺快速參考
